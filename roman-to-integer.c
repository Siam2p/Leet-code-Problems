#include <stdio.h>
#include <string.h>

int result;

int value(char ch) {
    switch(ch) {
        case 'I': return 1;
        case 'V': return 5;
        case 'X': return 10;
        case 'L': return 50;
        case 'C': return 100;
        case 'D': return 500;
        case 'M': return 1000;
        default: return 0;
    }
}


int romanToInt(char s[]) {
    int len = strlen(s);
    result = 0;
    for(int i = 0; i < len - 1; i++){
      if(value(s[i]) < value(s[i+1])){
        result -= value(s[i]);
      }
      else{
        result += value(s[i]);
      }
    }
    result += value(s[len - 1]);
    return result;
}

int main(int argc, char *argv[]) {
    printf("%d", romanToInt("MCMXCIV"));
    return 0;
}