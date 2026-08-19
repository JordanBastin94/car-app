import { Service, signal } from '@angular/core';
import { LoginForm } from '../../../features/auth-features/auth.model';

@Service()
export class AuthService {

    isLogged = signal<boolean>(false);
    isAdmin = signal<boolean>(false);

    constructor(){
        if(localStorage.getItem('isLogged') === 'true'){
           // this.isLogged.set(true);
        }

        if(localStorage.getItem('isAdmin') === 'true'){
            //this.isAdmin.set(true);
        }
    }

login(loginForm : LoginForm){
    if(loginForm.email === 'admin@admin.com' && loginForm.password === 'admin1234'){
        this.isLogged.set(true);
        this.isAdmin.set(true);

        localStorage.setItem("isLogged","true");
        localStorage.setItem("isAdmin","true");
    }
}


logout(){
    this.isLogged.set(false);
    this.isAdmin.set(false);

    //ici on peut tout vider car on a que deux infos stockées
    localStorage.clear()
}

}
