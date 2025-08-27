package com.barbearia.api.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;

/**
 * Controller para a página inicial e rotas básicas
 */
@Controller
public class HomeController {

    @GetMapping("/")
    @ResponseBody
    public String home() {
        return """
            <!DOCTYPE html>
            <html lang="pt-BR">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Sistema Barbearia - API REST</title>
                <style>
                    body {
                        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                        margin: 0;
                        padding: 0;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        color: white;
                        min-height: 100vh;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    .container {
                        text-align: center;
                        background: rgba(255,255,255,0.1);
                        backdrop-filter: blur(10px);
                        border-radius: 20px;
                        padding: 40px;
                        max-width: 600px;
                        box-shadow: 0 8px 32px rgba(0,0,0,0.1);
                    }
                    .title {
                        font-size: 2.5em;
                        margin-bottom: 10px;
                        text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
                    }
                    .subtitle {
                        font-size: 1.2em;
                        margin-bottom: 30px;
                        opacity: 0.9;
                    }
                    .endpoints {
                        background: rgba(255,255,255,0.1);
                        border-radius: 10px;
                        padding: 20px;
                        margin: 20px 0;
                        text-align: left;
                    }
                    .endpoint {
                        margin: 10px 0;
                        font-family: monospace;
                        background: rgba(0,0,0,0.2);
                        padding: 8px 12px;
                        border-radius: 5px;
                        font-size: 0.9em;
                    }
                    .method {
                        color: #4ade80;
                        font-weight: bold;
                    }
                    .url {
                        color: #60a5fa;
                    }
                    .link {
                        display: inline-block;
                        background: #4ade80;
                        color: white;
                        padding: 12px 24px;
                        text-decoration: none;
                        border-radius: 8px;
                        margin: 10px;
                        font-weight: bold;
                        transition: transform 0.2s;
                    }
                    .link:hover {
                        transform: translateY(-2px);
                        box-shadow: 0 4px 12px rgba(74, 222, 128, 0.4);
                    }
                    .status {
                        color: #4ade80;
                        font-weight: bold;
                        font-size: 1.1em;
                        margin: 20px 0;
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="title">💈 Sistema Barbearia</div>
                    <div class="subtitle">API REST funcionando perfeitamente!</div>
                    
                    <div class="status">🟢 Status: ONLINE</div>
                    
                    <div class="endpoints">
                        <h3>📋 Endpoints Disponíveis:</h3>
                        <div class="endpoint"><span class="method">GET</span> <span class="url">/api/usuarios</span> - Listar usuários</div>
                        <div class="endpoint"><span class="method">GET</span> <span class="url">/api/usuarios/{id}</span> - Buscar por ID</div>
                        <div class="endpoint"><span class="method">GET</span> <span class="url">/api/usuarios/telefone/{telefone}</span> - Buscar por telefone</div>
                        <div class="endpoint"><span class="method">POST</span> <span class="url">/api/usuarios</span> - Criar usuário</div>
                        <div class="endpoint"><span class="method">PUT</span> <span class="url">/api/usuarios/{id}</span> - Atualizar usuário</div>
                        <div class="endpoint"><span class="method">DELETE</span> <span class="url">/api/usuarios/{id}</span> - Excluir usuário</div>
                    </div>
                    
                    <a href="/api/usuarios" class="link">📋 Ver Usuários</a>
                    <a href="/h2-console" class="link">🗄️ Console H2</a>
                </div>
            </body>
            </html>
            """;
    }

    @GetMapping("/status")
    @ResponseBody
    public String status() {
        return "{\"status\": \"OK\", \"message\": \"API funcionando\", \"timestamp\": \"" + 
               java.time.LocalDateTime.now() + "\"}";
    }
}
