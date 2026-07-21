//======BLUEPRINT FOR CONTACT CLASS========
class Contact{
    private _name: string;
    private _phone: string;

    constructor( name:string, phone:string){
        this._name = name;
        this._phone =phone;
    }

    //Getter for Name: used for encapsulation
    public get name(): string{
        return this._name;
    }
    public get phone(): string{
        return this._phone;
    }
    
    //Setter for Name: used for encapsulation
    public set phone(newPhone: string){
        //basic validation for phone number
        if (newPhone.length >=7){
            this._phone = newPhone;
        }
        else{
            console.log("Invalid phone number");
        }
    }

    public displayInfo(): void{
        console.log(`Name: ${this._name}, Phone: ${this._phone}`);
    }
}

//=========PERSONAL CONTACTS(A SUBCLASS)========
//Child Class 1

class PersonalContact extends Contact{
    private _relationship: string;

    constructor(name: string, phone: string, relationship: string){
        super(name, phone); //call the constructor of the parent class and it always has to be the first line in the constructor of the child class
        this._relationship = relationship;
    }

    //polymorphism: overriding the parent's display
    public override displayInfo(): void{
        console.log(`[personal] Name: ${this.name} | Phone: ${this.phone} |Relationship: ${this._relationship}`)
    }
}

//====Business contact===========
class BusinessContact extends Contact{
    private _company : string;
    
    constructor( name: string, phone: string, company: string){
        super(name, phone);
        this._company =company;
    }

    public override displayInfo(): void {
        console.log(`[Business]  Name: ${this.name} | Phone: ${this.phone} |Company: ${this._company}`)
    }

}

class AddressBook{
    //compostion:AddreddBook contains an array of Contact objects

    //method to add a contact to the address book
    private contacts : Contact[] =[]; 
    //relating it to parent class Contact and making it an array to hold multiple contacts
    public addContact(contact: Contact): void{
        this.contacts.push(contact);
        console.log(`Succesfully added ${contact.name} to the address book`);
    }

    //method to display all contacts in the address book
    public displayAll(): void{
        console.log("\n ---- Address Book  Entries ------:");
        this.contacts.forEach(contact =>
 //Runtime polymorphism: the displayInfo method that will be called is determined at runtime based on the type of the contact object (PersonalContact or BusinessContact)
            { contact.displayInfo();
             });
    }
}
