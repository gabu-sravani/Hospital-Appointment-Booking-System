from flask import Flask, render_template, request
import pandas as pd
import os

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/book', methods=['POST'])
def book():

    name = request.form['name']
    phone = request.form['phone']
    doctor = request.form['doctor']
    date = request.form['date']
    time = request.form['time']

    data = {
        'Name':[name],
        'Phone':[phone],
        'Doctor':[doctor],
        'Date':[date],
        'Time':[time]
    }

    df = pd.DataFrame(data)

    file = 'appointments.csv'

    if os.path.exists(file):
        df.to_csv(file,
                  mode='a',
                  header=False,
                  index=False)
    else:
        df.to_csv(file,index=False)

    return "Appointment Saved Successfully"

if __name__ == '__main__':
    app.run(debug=True)