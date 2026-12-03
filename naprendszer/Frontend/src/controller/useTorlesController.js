import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { bolygoTorol } from '../model/api.js';

export default function useTorlesController() {
  const navigate = useNavigate();
  const [id, setId] = useState('');
  const [hiba, setHiba] = useState('');
  const [folyamatban, setFolyamatban] = useState(false);

  const torles = async (e) => {
    e.preventDefault();
    setHiba('');
    if (!/^\d+$/.test(id.trim())) {
      return setHiba('Kérem adjon meg egy érvényes égitest azonosítót (egész szám)!');
    }
    setFolyamatban(true);
    try {
      await bolygoTorol(id.trim());
      navigate('/bolygok');
    } catch (err) {
      setHiba(err.message);
      window.alert(err.message);
    } finally {
      setFolyamatban(false);
    }
  };

  return { id, setId, hiba, folyamatban, torles };
}
