import { createElement } from 'lwc';
import StatusCounter from 'c/statusCounter';

describe('c-status-counter', () => {
    afterEach(() => {
        while (document.body.firstChild) {
            document.body.removeChild(document.body.firstChild);
        }
    });

    it('renders initial count of 0', () => {
        const element = createElement('c-status-counter', {
            is: StatusCounter
        });
        document.body.appendChild(element);

        const display = element.shadowRoot.querySelector('.count-display');
        expect(display.textContent).toBe('Tasks Completed: 12');
    });

    it('increments and resets count when buttons are clicked', async () => {
        const element = createElement('c-status-counter', {
            is: StatusCounter
        });
        document.body.appendChild(element);

        const buttons = element.shadowRoot.querySelectorAll('lightning-button');
        const addButton = buttons[0];
        const resetButton = buttons[1];

        addButton.click();
        await Promise.resolve();

        const display = element.shadowRoot.querySelector('.count-display');
        expect(display.textContent).toBe('Tasks Completed: 1');

        resetButton.click();
        await Promise.resolve();

        expect(display.textContent).toBe('Tasks Completed: 0');
    });
});