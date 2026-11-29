@IsTest
private class DemoGreeterTest {
    @IsTest
    static void testGreetWithName() {
        String result = DemoGreeter.greet('Jenkins');
        System.assertEquals('Hello, Jenkins!', result, 'Expected greeting with name');
    }

    @IsTest
    static void testGreetBlankFallback() {
        String result = DemoGreeter.greet('');
        System.assertEquals('Hello, World!', result, 'Expected fallback greeting');
    }
}