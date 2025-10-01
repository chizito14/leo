import { Injectable } from '@nestjs/common';
import { UserConnection } from './user-connection';

@Injectable()
export class ConnectionManager {
  public user: UserConnection[] = []

  async addUser( user: UserConnection ) {
    if ( await this.validateUserById(user.id) )
      this.user.push( user ) 
  }

  async findUserById( id: string ) {
    return await this.user.filter( e => e.id === id )[0]
  }

  async removeUserBySocketId( socketId: string ) {
    this.user = this.user.filter( e => e.socket.id !== socketId )
  }

  async validateUserById( id: string ): Promise<boolean> {
    const result = this.user.filter( e => e.id === id )
    if ( result.length >= 1 ) return false
    return true
  }

}