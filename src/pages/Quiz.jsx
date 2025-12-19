import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { quizData } from '../data/quizData';

const Quiz = ({ userData, setUserData }) => {
    const navigate = useNavigate();
    const [questions, setQuestions] = useState([]);
    const [timer, setTimer] = useState(30);
    const [currentInfo, setCurrentInfo] = useState({
        idx: 0,
        score: 0,
        selectedOption: null,
        isCorrect: null,
        isFinished: false
    });

    useEffect(() => {
        // Filter and shuffle questions (basic filter for now)
        const filteredQuestions = quizData.questions.filter(
            q => q.category === userData.category && q.difficulty === userData.difficulty
        );

        // Fallback if no questions found (for demo stability)
        if (filteredQuestions.length === 0) {
            alert("No questions found for this selection! Redirecting home...");
            navigate('/');
        } else {
            setQuestions(filteredQuestions);
        }
    }, [userData, navigate]);

    // Timer Logic
    useEffect(() => {
        if (!questions.length) return; // Wait for questions to load
        if (currentInfo.selectedOption) return; // Stop timer if answered

        const interval = setInterval(() => {
            setTimer((prev) => {
                if (prev <= 1) {
                    clearInterval(interval);
                    handleTimeOut();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [currentInfo.idx, currentInfo.selectedOption, questions.length]);

    // Reset timer when question changes
    useEffect(() => {
        setTimer(30);
    }, [currentInfo.idx]);

    const currentQ = questions[currentInfo.idx];

    const handleTimeOut = () => {
        // Mark as incorrect/skipped and show correct answer
        setCurrentInfo(prev => ({
            ...prev,
            selectedOption: 'TIMEOUT', // Special flag or just null
            isCorrect: false,
            score: prev.score // No points added
        }));
    };

    const handleOptionClick = (option) => {
        if (currentInfo.selectedOption) return; // Prevent multiple clicks

        const isCorrect = option === currentQ.correctAnswer;

        setCurrentInfo(prev => ({
            ...prev,
            selectedOption: option,
            isCorrect: isCorrect,
            score: isCorrect ? prev.score + 1 : prev.score
        }));
    };

    const handleNext = () => {
        if (currentInfo.idx + 1 < questions.length) {
            setCurrentInfo(prev => ({
                ...prev,
                idx: prev.idx + 1,
                selectedOption: null,
                isCorrect: null
            }));
        } else {
            // Quiz Finished
            setUserData(prev => ({
                ...prev,
                score: currentInfo.score,
                totalQuestions: questions.length
            }));
            navigate('/result');
        }
    };

    const handleQuit = () => {
        navigate('/');
    };

    const getButtonClass = (option) => {
        let baseClass = "option-btn";
        if (!currentInfo.selectedOption) return baseClass;

        if (option === currentQ.correctAnswer) return `${baseClass} correct`;
        if (option === currentInfo.selectedOption) {
            return currentInfo.isCorrect ? `${baseClass} correct` : `${baseClass} incorrect`;
        }
        return baseClass;
    };

    if (!currentQ) return <div className="container"><p>Loading...</p></div>;

    return (
        <div className="container">
            <div className="card">
                <div className="quiz-header">
                    <span>Candidate: {userData.name}</span>
                    <span style={{ color: timer <= 10 ? 'red' : 'inherit', fontWeight: 'bold' }}>
                        Time: {timer}s
                    </span>
                    <span>Score: {currentInfo.score}</span>
                </div>

                <div className="question-section">
                    <div className="question-count">
                        Question {currentInfo.idx + 1} of {questions.length}
                    </div>
                    <h2 className="question-text">{currentQ.question}</h2>
                </div>

                <div className="options-grid">
                    {currentQ.options.map((option, index) => (
                        <button
                            key={index}
                            className={getButtonClass(option)}
                            onClick={() => handleOptionClick(option)}
                            disabled={!!currentInfo.selectedOption}
                        >
                            {option}
                        </button>
                    ))}
                </div>

                <div className="controls">
                    <button className="btn btn-secondary" onClick={handleQuit}>
                        Quit Quiz
                    </button>

                    {currentInfo.selectedOption && (
                        <button className="btn btn-primary" onClick={handleNext}>
                            {currentInfo.idx + 1 === questions.length ? 'Show Results' : 'Next Question'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Quiz;
