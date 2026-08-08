// print word count of given text

text="one two one two one";

// output { one:3, two:2}


// split the text
words=text.split(" ");
console.log(words);

// assign an empty object
wordcount={};


words.map(word => word in wordcount ? wordcount[word]+= 1:wordcount[word]= 1 );

console.log(wordcount);



