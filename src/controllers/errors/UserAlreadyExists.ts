export class UserAlreadyExists extends Error {
    constructor() {
        super();
        this.name = UserAlreadyExists.name;
        this.message = "User already exists!";
    }
}