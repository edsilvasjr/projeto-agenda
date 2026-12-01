export interface Usuario {
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    image?: string;
}

// O login devolve os dados do usuário junto com o token
export interface RespostaLogin extends Usuario {
    accessToken: string;
    refreshToken?: string;
}
