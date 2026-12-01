import { LightningElement } from 'lwc';

export default class DemoGreetingCard extends LightningElement {
    visitorname="Kaviya selvi"
    handleChange(event){
        this.visitorname= event.target.value;
    }
}