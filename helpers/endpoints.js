export const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const endpoints = {
  posts: `${BASE_URL}/posts`,
  postById: (id) => `${BASE_URL}/posts/${id}`,
};
