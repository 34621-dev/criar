import { useState } from 'react';
import './Usuarios.css'

export default function Usuarios(){
    return(
        <>
        <div>
          <h1>Activesoft</h1>
          <p>Fazer login</p>
          <label htmlFor="">Login</label>
          <input placeholder='Digite seu email...' type="text" />
          <label htmlFor="">Senha</label>
          <input placeholder='Digite sua senha...' type="password" />
          <button>Entrar</button>
          </div>
        </>
    )
};