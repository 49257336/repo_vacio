
class Alumno {
  constructor(username, DNI) {
    this.username = username;
    this.DNI = DNI;
  }
  mostrarUser(){
    return this.username;
  }
  mostrarDNI(){
    return this.DNI;
  }
}