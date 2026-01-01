using {cap.db} from '../db/schema';
 
service MyService @(requires: 'authenticated-user') {
   
    @restrict:[
        { grant: '*', to : 'capAdmin'},
            ]
    entity Books as projection on db.Books;
 
}