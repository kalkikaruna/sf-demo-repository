import { LightningElement } from 'lwc';

export default class StatusCounter extends LightningElement {
    count = 0;

    handleIncrement() {
        this.count += 1;
    }

    handleReset() {
        this.count = 0;
    }
}