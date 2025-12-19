# main.py
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, MinMaxScaler
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score, confusion_matrix
import io
import os

app = FastAPI()

# Enable CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage for demo purposes (use DB or unique session IDs for production)
DATA_STORE = {}

class PipelineRequest(BaseModel):
    filename: str
    target_column: str
    scaling: Optional[str] = "None" # None, Standard, MinMax
    split_ratio: float = 0.2
    model_type: str # LogisticRegression, DecisionTree

@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    if not file.filename.endswith(('.csv', '.xlsx')):
        raise HTTPException(status_code=400, detail="Invalid file format")
    
    try:
        contents = await file.read()
        if file.filename.endswith('.csv'):
            df = pd.read_csv(io.BytesIO(contents))
        else:
            df = pd.read_excel(io.BytesIO(contents))
        
        # simple cleaning: drop rows with nulls for this MVP
        df = df.dropna()
        
        # Save to store
        DATA_STORE[file.filename] = df
        
        return {
            "filename": file.filename,
            "columns": list(df.columns),
            "rows": len(df),
            "preview": df.head().to_dict()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/run-pipeline")
def run_pipeline(config: PipelineRequest):
    if config.filename not in DATA_STORE:
        raise HTTPException(status_code=404, detail="File not found. Upload first.")
    
    df = DATA_STORE[config.filename].copy()
    
    # 1. Feature Selection (Auto-select all numeric except target)
    X = df.drop(columns=[config.target_column]).select_dtypes(include=[np.number])
    y = df[config.target_column]
    
    # 2. Train Test Split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=config.split_ratio, random_state=42
    )
    
    # 3. Preprocessing
    if config.scaling == "StandardScaler":
        scaler = StandardScaler()
        X_train = scaler.fit_transform(X_train)
        X_test = scaler.transform(X_test)
    elif config.scaling == "MinMaxScaler":
        scaler = MinMaxScaler()
        X_train = scaler.fit_transform(X_train)
        X_test = scaler.transform(X_test)
        
    # 4. Model Training
    model = None
    if config.model_type == "LogisticRegression":
        model = LogisticRegression()
    elif config.model_type == "DecisionTree":
        model = DecisionTreeClassifier()
        
    model.fit(X_train, y_train)
    preds = model.predict(X_test)
    
    # 5. Results
    acc = accuracy_score(y_test, preds)
    cm = confusion_matrix(y_test, preds).tolist()
    
    return {
        "accuracy": round(acc * 100, 2),
        "confusion_matrix": cm,
        "message": "Pipeline executed successfully"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
