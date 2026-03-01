import { test, expect } from '@playwright/test';
test.describe('Data driven invalid login tests', () => {   
    const alldata = [
        {   
            scenario: 'invalid username and password',
            username: 'invalid_user',

            password: 'invalid_pass',   
            errorMsg: 'Epic sadface: Username and password do not match any user in this service'
        },
        {
            scenario: 'valid username and invalid password',
            username: 'standard_user',

            password: 'invalid_pass',

            errorMsg: 'Epic sadface: Username and password do not match any user in this service'
        }];
        
    });