import type { Usuario   } from "../types/Usuarios";
import { api } from "./axiosConfig";

export const obtenerUsuarios = async (): Promise<Usuario[]> => {
  const respuesta = await api.get("/users");
  return respuesta.data;
};