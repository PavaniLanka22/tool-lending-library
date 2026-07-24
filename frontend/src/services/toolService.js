import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api/tools",
});

export const getTools = () => API.get("/");

export const createTool = (data) => API.post("/", data);

export const updateTool = (id, data) =>
    API.put(`/${id}`, data);

export const deleteTool = (id) =>
    API.delete(`/${id}`);