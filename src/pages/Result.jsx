import React from 'react';
import { useNavigate } from 'react-router-dom';

const Result = ({ userData, setUserData }) => {
    const navigate = useNavigate();

    const handleHome = () => {
        setUserData(null);
        navigate('/');
    };

    return (
        <div className="container">
            <div className="card">
                <h1 className="title">Quiz Completed!</h1>
                <p>Congratulations, <strong>{userData?.name}</strong>!</p>

                <div className="score">
                    {userData?.score} / {userData?.totalQuestions}
                </div>

                <p style={{ marginBottom: '2rem', color: '#666' }}>
                    Category: {userData?.category} <br />
                    Difficulty: {userData?.difficulty}
                </p>

                <button className="btn btn-primary" onClick={handleHome}>
                    Go to Home
                </button>
            </div>
        </div>
    );
};

export default Result;
