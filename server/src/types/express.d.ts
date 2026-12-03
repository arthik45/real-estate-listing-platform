// declare global {
//     namespace Express {
//         interface Request {
//             user?: {
//                 id: string;
//                 role?: string;
//             };
//         }
//     }
// }

export { };

declare global {
    namespace Express {
        interface User {
            id: string;
            role: string;
        }

        interface Request {
            user?: User;
        }
    }
}

export { };