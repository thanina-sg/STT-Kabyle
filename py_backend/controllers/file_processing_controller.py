from flask import request, jsonify
import os
from werkzeug.utils import secure_filename

class WhisperController:
    @staticmethod
    def transcribe_audio(audio_file):
        """
        Whisper transcription controller
        This will handle OpenAI Whisper model transcription
        """
        # TODO: Implement actual Whisper transcription logic here
        # Example: result = whisper_model.transcribe(audio_file)
        # return result['text']
        pass

class DeepgramController:
    @staticmethod
    def transcribe_audio(audio_file):
        """
        Deepgram transcription controller
        This will handle Deepgram Nova model transcription
        """
        # TODO: Implement actual Deepgram transcription logic here
        # Example: result = deepgram_client.transcribe(audio_file)
        # return result['transcript']
        pass


# if you reading this i hope you do understand this code and the next move for your project from here. and if you don't 
# understand i will explain it anyway lol. XOXO - adem. and yes i did miss you