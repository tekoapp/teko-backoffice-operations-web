import { setupServer } from 'msw/node';

export const server = setupServer();
export const API = '*/api/operations/v1';
