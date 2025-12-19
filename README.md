# ML Pipeline Builder

A visual, no-code machine learning pipeline builder inspired by Orange Data Mining. Build ML workflows with an intuitive drag-and-drop interface.

## Project Structure

```
ml-pipeline-builder/
│
├── backend/                  # Python FastAPI Backend
│   ├── main.py              # Main FastAPI server
│   ├── requirements.txt     # Python dependencies
│   └── __init__.py          # Package marker
│
├── frontend/                # React Frontend
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── App.js           # Main React component
│   │   ├── index.js         # Entry point
│   │   └── index.css        # Tailwind CSS imports
│   ├── package.json         # npm dependencies
│   ├── tailwind.config.js   # Tailwind configuration
│   └── postcss.config.js    # PostCSS configuration
│
├── sample_data/             # Sample datasets for testing
│   ├── iris.csv             # Iris flower dataset
│   └── titanic.csv          # Titanic survival dataset
│
└── README.md                # This file
```

## Features

✨ **Visual Pipeline Builder**: Linear step-by-step ML workflow construction  
📊 **Data Upload**: Support for CSV and Excel files  
🔧 **Preprocessing**: Automatic data cleaning and scaling (Standard/MinMax)  
✂️ **Train-Test Split**: Interactive slider for ratio adjustment  
🧠 **Model Selection**: Logistic Regression & Decision Tree  
📈 **Results Visualization**: Accuracy metrics and confusion matrix  
🎨 **Beautiful UI**: Built with Tailwind CSS and Lucide icons

## Setup Instructions

### Prerequisites

- **Python 3.8+** installed
- **Node.js 16+** and npm installed

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment (recommended):
   ```bash
   python -m venv venv
   
   # Windows
   venv\Scripts\activate
   
   # Mac/Linux
   source venv/bin/activate
   ```

3. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Start the FastAPI server:
   ```bash
   python main.py
   ```
   
   The backend will run on `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install npm dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```
   
   The frontend will open automatically at `http://localhost:3000`

## Usage Guide

1. **Upload Dataset**: Click the file upload button and select a CSV or Excel file (try the sample data in `sample_data/`)

2. **Configure Preprocessing**:
   - Select your target column (the label you want to predict)
   - Choose a scaling strategy: None, StandardScaler, or MinMaxScaler

3. **Adjust Train-Test Split**: Use the slider to set the test size ratio (10%-50%)

4. **Select Model**: Choose between Logistic Regression or Decision Tree

5. **Run Pipeline**: Click "Run Pipeline" to train the model

6. **View Results**: See accuracy score and confusion matrix

## Sample Data

Two datasets are included in `sample_data/`:

- **iris.csv**: Classic iris flower classification (3 species, 4 features)
- **titanic.csv**: Titanic survival prediction (binary classification)

Perfect for testing the pipeline immediately!

## Technology Stack

### Backend
- **FastAPI**: Modern Python web framework
- **Pandas**: Data manipulation
- **Scikit-learn**: Machine learning algorithms
- **Uvicorn**: ASGI server

### Frontend
- **React**: UI framework
- **Axios**: HTTP client
- **Tailwind CSS**: Utility-first styling
- **Lucide React**: Beautiful icons

## API Endpoints

### POST `/upload`
Upload a CSV/Excel file for analysis
- **Input**: multipart/form-data file
- **Output**: File metadata, columns, preview

### POST `/run-pipeline`
Execute the ML pipeline
- **Input**: JSON configuration (filename, target, scaling, split_ratio, model_type)
- **Output**: Accuracy, confusion matrix

## Future Enhancements

- [ ] More preprocessing options (encoding categorical variables)
- [ ] Additional models (Random Forest, SVM, Neural Networks)
- [ ] Feature engineering tools
- [ ] Model comparison view
- [ ] Export trained models
- [ ] Data visualization charts
- [ ] Real drag-and-drop canvas (React Flow integration)

## Development Notes

- The backend uses in-memory storage (`DATA_STORE`) for simplicity. For production, implement proper session management or database storage.
- Non-numeric columns are automatically filtered for the MVP. Future versions could add encoding features.
- CORS is enabled for all origins in development. Restrict this in production.

## Troubleshooting

**Backend won't start:**
- Ensure Python 3.8+ is installed
- Check that all dependencies are installed: `pip list`
- Verify port 8000 is not in use

**Frontend won't start:**
- Delete `node_modules` and run `npm install` again
- Clear npm cache: `npm cache clean --force`
- Verify port 3000 is available

**Upload fails:**
- Ensure backend is running on port 8000
- Check file format (CSV or Excel only)
- Verify file has proper headers

## License

MIT License - Feel free to use for learning and projects!

## Credits

Built as a demonstration of full-stack ML application development, inspired by Orange Data Mining's visual approach to machine learning.
