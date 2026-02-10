export interface UserProfile {
    role: string;
    name: string;
    workspace: string;
    rag_collection: string;
    capabilities: string[];
    show_code: boolean;
    email: string;
}

declare global {
    namespace Express {
        interface User extends UserProfile { }
    }
}
