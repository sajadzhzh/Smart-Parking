from fastapi import WebSocket

class ConnectionManager():

    def __init__(self):
        self.active_connections = []

    async def connect(self, webSocket: WebSocket):
        await webSocket.accept()
        self.active_connections.append(webSocket)

    async def disconnect(self, webSocket: WebSocket):
        self.active_connections.remove(webSocket)

    async def broadcast(self, data: dict):
        for con in self.active_connections:
            await con.send_json(data)