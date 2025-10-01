import { MessageBody, OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io'
import { Logger } from '@nestjs/common';
import { ConnectionManager } from './service/connection-manager';
import { Hiker } from 'src/hiker/entity/hiker.entity';

@WebSocketGateway({
  cors: { origin: '*' } 
})
export class WsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  
  private readonly logger = new Logger('WEBSOCKET-MS')

  @WebSocketServer()
  public server: Server

  constructor( private readonly manager: ConnectionManager ) {}

  /*@SubscribeMessage('')
  handleMessage(@MessageBody() data: any): string {
    console.log(`Received message: ${data}`);
    this.logger.log('Panic Received')
    return 'recibido'
  }*/

  async sendPanic( idBaliza: string, idPanic: string, hiker: Hiker ) {
    console.log(hiker)
    for (let i of this.manager.user) {
      i.socket.emit('send-panic', {idBaliza: idBaliza, idPanic: idPanic, hiker: hiker})
    }
    this.logger.log(['Panic: ', hiker.id])
  }
  
  async sendSimplePanic( idBaliza: string, idPanic: string, hiker: string ) {
    for (let i of this.manager.user) {
      i.socket.emit('send-simple-panic', {idBaliza: idBaliza, idPanic: idPanic, hiker: hiker})
    }
    this.logger.log(['Panic: ', idBaliza])
  }

  async handleConnection(client: Socket) {
    const idUser = client.handshake.auth.userId
    console.log('connected: ', client.handshake.auth)
    const validate = await this.manager.validateUserById( idUser )
    if ( validate ) await this.manager.addUser({ id: idUser, socket: client })
  }
  
  async handleDisconnect(client: Socket) { 
    await this.manager.removeUserBySocketId(client.id) 
  }

}