from flask import Flask, render_template, jsonify
import os
import json

app = Flask(__name__)

# تحميل الروابط من ملف JSON
def load_links():
    with open('data/links.json', 'r', encoding='utf-8') as f:
        return json.load(f)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/links')
def get_links():
    return jsonify(load_links())

if __name__ == 'main':
    app.run(debug=True)