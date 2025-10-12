const BACK_URL = import.meta.env.VITE_BACK_URL;

const checkAuth = async (setUser, setProfile, setLoading, navigate) => {
  try {
    console.log('Checking auth with credentials...');

    const res = await fetch(`${BACK_URL}/api/user`, {
      method: 'GET',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    console.log('Auth response status:', res.status);

    if (res.ok) {
      const data = await res.json();
      setUser(data.mUser);
      setProfile(data.profile);
    } else {
      console.log('User not authenticated, redirecting to home');
      navigate('/');
    }
  } catch (err) {
    console.error('Auth check error:', err);
    navigate('/');
  } finally {
    setLoading(false);
  }
};

export default checkAuth;
