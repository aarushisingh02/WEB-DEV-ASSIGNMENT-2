from flask import Flask, render_template, request, jsonify, redirect, url_for
from datetime import datetime
import json
import os

app = Flask(__name__)
app.config['SECRET_KEY'] = 'your-secret-key-here'

# Simple in-memory storage (in production, use a database)
events = [
    {
        'id': 1,
        'title': 'Tech Conference 2026',
        'date': '2026-05-15',
        'time': '09:00',
        'location': 'San Francisco Convention Center',
        'description': 'Annual technology conference featuring the latest innovations in AI, blockchain, and cloud computing',
        'category': 'Technology',
        'capacity': 500,
        'registered': 127,
        'price': 299,
        'image': 'https://images.unsplash.com/photo-1582192904915-d89c7250b235?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwY29uZmVyZW5jZSUyMHByZXNlbnRhdGlvbnxlbnwxfHx8fDE3NzU1NDMzMDh8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
        'id': 2,
        'title': 'Summer Music Festival',
        'date': '2026-06-20',
        'time': '14:00',
        'location': 'Golden Gate Park',
        'description': 'Live music performances from top artists across multiple stages',
        'category': 'Music',
        'capacity': 1000,
        'registered': 543,
        'price': 149,
        'image': 'https://images.unsplash.com/photo-1672841821756-fc04525771c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsJTIwY3Jvd2QlMjBjb25jZXJ0fGVufDF8fHx8MTc3NTQ0OTQxMnww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
        'id': 3,
        'title': 'Food & Wine Expo',
        'date': '2026-07-10',
        'time': '11:00',
        'location': 'Downtown Convention Hall',
        'description': 'Taste cuisines from around the world with premium wine pairings',
        'category': 'Food & Drink',
        'capacity': 300,
        'registered': 89,
        'price': 89,
        'image': 'https://images.unsplash.com/photo-1695909571191-5e0ed961672e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwd2luZSUyMGRpbmluZyUyMGVsZWdhbnR8ZW58MXx8fHwxNzc1NTQzMzA5fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
        'id': 4,
        'title': 'Business Networking Summit',
        'date': '2026-08-05',
        'time': '18:00',
        'location': 'Hilton Downtown',
        'description': 'Connect with industry leaders and expand your professional network',
        'category': 'Business',
        'capacity': 200,
        'registered': 54,
        'price': 199,
        'image': 'https://images.unsplash.com/photo-1675716921224-e087a0cca69a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG5ldHdvcmtpbmclMjBldmVudHxlbnwxfHx8fDE3NzU1NDE0OTB8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
        'id': 5,
        'title': 'New Year Celebration 2027',
        'date': '2026-12-31',
        'time': '20:00',
        'location': 'City Square',
        'description': 'Ring in the new year with spectacular fireworks and live entertainment',
        'category': 'Celebration',
        'capacity': 2000,
        'registered': 856,
        'price': 79,
        'image': 'https://images.unsplash.com/photo-1766933161362-ccf4050529a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjZWxlYnJhdGlvbiUyMHBhcnR5JTIwbGlnaHRzfGVufDF8fHx8MTc3NTU0MzMxMHww&ixlib=rb-4.1.0&q=80&w=1080'
    }
]

registrations = []

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/events')
def events_page():
    return render_template('events.html', events=events)

@app.route('/register/<int:event_id>')
def register_page(event_id):
    event = next((e for e in events if e['id'] == event_id), None)
    if not event:
        return redirect(url_for('events_page'))
    return render_template('register.html', event=event)

@app.route('/admin')
def admin_page():
    return render_template('admin.html', events=events, registrations=registrations)

# API Endpoints
@app.route('/api/events', methods=['GET'])
def get_events():
    return jsonify(events)

@app.route('/api/events/<int:event_id>', methods=['GET'])
def get_event(event_id):
    event = next((e for e in events if e['id'] == event_id), None)
    if event:
        return jsonify(event)
    return jsonify({'error': 'Event not found'}), 404

@app.route('/api/register', methods=['POST'])
def register_for_event():
    data = request.json
    event_id = data.get('event_id')
    event = next((e for e in events if e['id'] == event_id), None)
    
    if not event:
        return jsonify({'error': 'Event not found'}), 404
    
    if event['registered'] >= event['capacity']:
        return jsonify({'error': 'Event is full'}), 400
    
    registration = {
        'id': len(registrations) + 1,
        'event_id': event_id,
        'event_title': event['title'],
        'name': data.get('name'),
        'email': data.get('email'),
        'phone': data.get('phone'),
        'tickets': data.get('tickets', 1),
        'timestamp': datetime.now().isoformat()
    }
    
    registrations.append(registration)
    event['registered'] += registration['tickets']
    
    return jsonify({'success': True, 'registration': registration})

@app.route('/api/events', methods=['POST'])
def create_event():
    data = request.json
    new_event = {
        'id': max([e['id'] for e in events]) + 1 if events else 1,
        'title': data.get('title'),
        'date': data.get('date'),
        'time': data.get('time'),
        'location': data.get('location'),
        'description': data.get('description'),
        'capacity': int(data.get('capacity', 100)),
        'registered': 0,
        'image': data.get('image', 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800')
    }
    events.append(new_event)
    return jsonify({'success': True, 'event': new_event})

@app.route('/api/events/<int:event_id>', methods=['DELETE'])
def delete_event(event_id):
    global events
    events = [e for e in events if e['id'] != event_id]
    return jsonify({'success': True})

if __name__ == '__main__':
    app.run(debug=True, port=5000)