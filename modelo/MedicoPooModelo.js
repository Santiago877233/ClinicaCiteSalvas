class MedicoPooModelo {
    constructor () {
            this.medicos = [];
            
        
    }
     getAllMedicos() {
        return this.medicos
    }

    getMedicoById(idMedico) {
        return this.medicos.find(m => m.idMedico === idMedico);
    }

    addMedico(medico) {
        this.medicos.push(medico);
        return medico;
    }

    updateMedico(idMedico, data ){
        const index = this.medicos.findIndex(m => m.idMedico === idMedico);
        if (index === -1) return null;
    

    this.medicos[index] = { ...this.medicos[index], ...data};
    return this.medicos[index];

    }
    
}

const instance = new MedicoPooModelo; 
   Object.freeze(instance);

module.exports = instance;