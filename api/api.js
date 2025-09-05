import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000', // Cambiar por tu backend
});

export const getMessages = async () => {
  const res = await api.get('/messages');
  return res.data;
};

export const getEvents = async () => {
  const res = await api.get('/events');
  return res.data;
};
