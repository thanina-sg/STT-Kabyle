from flask import Flask
from flask_cors import CORS
from config import config
import os

def create_app(config_name='default'):
    """Application factory pattern"""
    app = Flask(__name__)
    
    # Load configuration
    app.config.from_object(config[config_name])
    
    # Enable CORS for frontend integration
    CORS(app)
    
    # No need to create upload directory since we're not storing files
    
    
    # Register blueprints
    from routes.file_routes import file_routes
    app.register_blueprint(file_routes, url_prefix='/api')
    
    # Root endpoint
    @app.route('/')
    def index():
        return {
            'message': 'Speech-to-Text API Server',
            'version': '1.0.0',
            'description': 'Flask backend for real-time speech-to-text conversion',
            'models': ['whisper', 'deepgram'],
            'endpoints': {
                'whisper': '/api/transcribe/whisper (POST)',
                'deepgram': '/api/transcribe/deepgram (POST)',
                'health': '/api/health (GET)'
            }
        }
    
    return app

if __name__ == '__main__':
    # Get configuration from environment variable
    config_name = os.environ.get('FLASK_CONFIG', 'development')
    app = create_app(config_name)
    
    # Run the application
    app.run(
        host='0.0.0.0',
        port=int(os.environ.get('PORT', 5000)),
        debug=app.config['DEBUG']
    )
