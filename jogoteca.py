from flask import Flask, render_template, request, redirect, session,flash, url_for, send_from_directory
from flask_sqlalchemy import SQLAlchemy



# class Jogo:
#     def __init__(self, nome, categoria, console):
#         self.nome=nome
#         self.categoria=categoria
#         self.console=console
        
# jogo1 = Jogo('Tetris', 'Puzzle', 'Atari')
# jogo2 = Jogo('God of War', 'Rack n Slash', 'PS2')
# jogo3 = Jogo('Mortal Kombat', 'Luta', 'PS2')
# lista = [jogo1, jogo2, jogo3]


app = Flask(__name__)
app.config.from_pyfile('config.py')   

db=SQLAlchemy(app)

from views import * 

if __name__ == "__main__":
    app.run(debug=True, port=5001)

# class Usuario:
#     def __init__(self, nome, nickname, senha):
#         self.nome=nome
#         self.nickname=nickname
#         self.senha=senha
        
# usuario1=Usuario("Bruno", "BD", "123")
# usuario2=Usuario("Maria", "Silva", "321")
# usuario3=Usuario("Pedro", "Madeira", "987")

# usuarios={usuario1.nickname: usuario1,
#           usuario2.nickname: usuario2,
#           usuario3.nickname: usuario3
#           }



    
    
#aquilo de passar páginas por meuio do recurso QueryString
#127.0.0.1:500/proxima=novo 
#como não é uma informação delicada podemos passar na URL a próxima pagina que queremos ir
#request.args.get('proxima'). cfriando variavel proxiama, 
#isso no login, não pode esqucer de inicializar, "proxima=proxima"

#dps alteramos o html, login.html
#<input type="hidden" name="proxima" value="{{ proxima }}">

#não vai aparecer nas páginas poém vai guardar as informaçõess

#no autenticar, 
#proxima_pagina=request.form['proxima']
#return redirect('/{}'.format(proxima_pagina))

#06. 04