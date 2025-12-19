import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { quizData } from '../data/quizData';

import Typewriter from 'typewriter-effect';

const Home = ({ setUserData }) => {
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [difficulty, setDifficulty] = useState('');
    const navigate = useNavigate();

    const handleStart = () => {
        if (!name || !category || !difficulty) {
            alert("Please fill in all fields");
            return;
        }
        setUserData({ name, category, difficulty, score: 0 });
        navigate('/quiz');
    };

    return (
        <div className="container">
            <div className="card">
                <div className="home-header">
                    <img src="/azure-3d.png" alt="Azure" className="home-logo" />
                    <h1 className="title">Cloud Exam Prep</h1>
                    <img src="/aws-3d.png" alt="AWS" className="home-logo" />
                </div>
                <p style={{ marginBottom: '2rem', color: '#666' }}>Master Azure & AWS Certifications</p>

                <div className="input-group">
                    <label>
                        <Typewriter
                            options={{
                                strings: ['Enter Your Name'],
                                autoStart: true,
                                loop: true,
                            }}
                        />
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div className="input-group">
                    <label>Select Exam Category</label>
                    <select
                        className="form-control"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">Choose Category</option>
                        {quizData.categories.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                    </select>
                </div>

                <div className="input-group">
                    <label>Select Difficulty</label>
                    <select
                        className="form-control"
                        value={difficulty}
                        onChange={(e) => setDifficulty(e.target.value)}
                    >
                        <option value="">Choose Difficulty</option>
                        {quizData.difficulties.map(diff => (
                            <option key={diff} value={diff}>{diff}</option>
                        ))}
                    </select>
                </div>

                <button className="btn btn-primary" onClick={handleStart}>
                    Start Quiz
                </button>
            </div>
        </div>
    );
};

export default Home;
