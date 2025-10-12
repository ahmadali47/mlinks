const BACK_URL = import.meta.env.VITE_BACK_URL;

// import { useNavigate } from 'react-router-dom';

// const navigate = useNavigate();

const handleLogout = async (navigate) => {
    try {
        await fetch(`${BACK_URL}/api/logout`, {
            method: 'POST',
            credentials: 'include'
        });
        navigate('/');
    } catch (err) {
        console.error('Logout error:', err);
    }
};

export default handleLogout;