
public with sharing class DemoGreeter {
    public static String greet(String name) {
        String target = String.isBlank(name) ? 'World' : name.trim();
        return 'Hello, ' + target + '!';
    }
}