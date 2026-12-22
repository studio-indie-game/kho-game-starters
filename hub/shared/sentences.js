/* sentences.js — what the sentence games may say.
   The lessons give 40 sentence patterns ("Where's the sofa? It's in the {w}."). Dropping any lesson word into any pattern made nonsense
   ("The bedroom is under the cabinet."), so every pattern has its own sentences, written and read by hand. A line is "word: sentence";
   the word is the one that carries the meaning (the one shown as a picture, or swapped to make a wrong sentence).
   "a {w}" lines take a list of words that all fit, so they stay short. Loaded before engine.js. */
(function(root){
const an=w=>(/^[aeiou]/i.test(w)?'an ':'a ')+w;
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* fill(template, words): {a} = "a bag" / "an eraser", {w} = the bare word, {W} = capitalised */
const fill=(t,ws)=>ws.split(',').map(w=>w.trim()).map(w=>[w,cap(t.replace(/\{a\}/g,an(w)).replace(/\{w\}/g,w))]);
const own=t=>t.trim().split('\n').map(l=>{const i=l.indexOf(':');return [l.slice(0,i).trim(),l.slice(i+1).trim()]});
const SCHOOL='bag,book,crayon,eraser,pen,pencil,pencil case,ruler,desk,board,chair';
const TOYS='ball,bat,doll,game,kite,plane,teddy bear,train';
const BANK={
"What's this? It's a {w}.":fill("What's this? It's {a}.",SCHOOL),
"Is it a {w}? Yes, it is.":fill("Is it {a}? Yes, it is.",SCHOOL),
"This is my {w}.":fill("This is my {w}.",TOYS),
"This is my {w}.#body":fill("This is my {w}.",'leg,foot,mouth,head,ear,arm,hand,hair,face'),
"He's a boy. He's my {w}.":own(`
student: He's a boy. He's my student.
man: He's a man. He's my teacher.
boy: He's a boy. He's my friend.
teacher: He's a man. He's a teacher.`),
"She's a girl. She's my {w}.":own(`
girl: She's a girl. She's my friend.
student: She's a girl. She's my student.
woman: She's a woman. She's my teacher.
teacher: She's a woman. She's a teacher.`),
"Is he a {w}? Yes, he is.":fill("Is he {a}? Yes, he is.",'boy,man,student,teacher'),
"Is she your {w}? No, she isn't.":own(`
teacher: Is she your teacher? No, she isn't.
student: Is she your student? No, she isn't.
girl: Is she a girl? Yes, she is.
woman: Is she a woman? Yes, she is.`),
"He's a {w}. He's my classmate.":own(`
boy: He's a boy. He's my classmate.
student: He's a student. He's my classmate.
girl: She's a girl. She's my classmate.
teacher: She's a teacher. She's my friend.`),
"I have a {w}.":own(`
baby: I have a baby brother.
grandpa: I have a grandpa.
grandma: I have a grandma.
mom: I have a mom and a dad.
dad: I love my dad.
birthday cake: I have a birthday cake.
birthday party: I have a birthday party.`),
"Where's the sofa? It's in the {w}.":own(`
living room: Where's the sofa? It's in the living room.
bedroom: Where's the bed? It's in the bedroom.
kitchen: Where's the table? It's in the kitchen.
bathroom: Where's the shower? It's in the bathroom.
TV: Where's the TV? It's in the living room.
cabinet: Where's the cabinet? It's in the kitchen.
bed: Where's the ball? It's under the bed.
shower: Where's the duck? It's in the shower.`),
"The table is next to the {w}.":own(`
bed: The table is next to the bed.
sofa: The lamp is next to the sofa.
cabinet: The chair is next to the cabinet.
TV: The clock is next to the TV.
house: The tree is next to the house.
shower: The chair is next to the shower.`),
"The game is on the {w}.":own(`
bed: The game is on the bed.
cabinet: The clock is on the cabinet.
sofa: The cat is on the sofa.
table: The water is on the table.
chair: The bag is on the chair.
desk: The book is on the desk.`),
"The {w} is under the water.":own(`
ball: The ball is under the bed.
cat: The cat is under the table.
bag: The bag is under the desk.
box: The box is under the chair.
fish: The fish is under the water.
kite: The kite is under the sofa.`),
"The bedroom is under the {w}.":own(`
ball: The ball is under the bed.
cat: The cat is under the table.
clock: The clock is on the cabinet.
bag: The bag is under the desk.
fish: The fish is under the water.
kite: The kite is under the sofa.`),
"There's a store on the {w}.":own(`
street: There's a store on the street.
library: There's a library on the street.
park: There's a park on the street.
store: There's a store next to the park.
house: There's a house on the street.`),
"There's a library in the {w}.":own(`
town center: There's a library in the town center.
swimming pool: There's a swimming pool in the park.
playground: There's a playground in the park.
flower: There's a flower in the park.
store: There's a store in the town center.
park: There's a park in the town center.`),
"A {w} can run.":own(`
dog: A dog can run.
chicken: A chicken can run.
sheep: A sheep can run.
duck: A duck can swim.
bird: A bird can fly.
bee: A bee can fly.
cow: A cow can walk.
donkey: A donkey can run.`),
"Can a {w} talk? No, it can't.":own(`
cow: Can a cow talk? No, it can't.
dog: Can a dog fly? No, it can't.
bird: Can a bird fly? Yes, it can.
duck: Can a duck swim? Yes, it can.
bee: Can a bee talk? No, it can't.
sheep: Can a sheep fly? No, it can't.
donkey: Can a donkey run? Yes, it can.
chicken: Can a chicken talk? No, it can't.`),
"Are these your {w}? Yes, they are.":fill("Are these your {w}? Yes, they are.",'jeans,pants,shoes,socks,boots,gloves'),
"Are these your {w}? No, they aren't.":fill("Are these your {w}? No, they aren't.",'jeans,pants,shoes,socks,boots,gloves'),
"I don't like {w}.":own(`
bread: I don't like bread.
candy: I like candy.
milk: I don't like milk.
rice: I like rice.
banana: I like bananas.
lemon: I don't like lemons.
potato: I like potatoes.
tomato: I don't like tomatoes.`),
"Let's {w}. Great idea!":fill("Let's {w}. Great idea!",'fly a kite,make a cake,paint a picture,play a game,play soccer,read a book,sing a song,write a story'),
"Let's {w}. No!":own(`
fly a kite: Let's fly a kite. It's too hot!
make a cake: Let's make a cake. Great idea!
paint a picture: Let's paint a picture. OK!
play a game: Let's play a game. OK!
play soccer: Let's play soccer. It's too hot!
read a book: Let's read a book. Great idea!`),
"I have {w} on.":fill("I have {w} on Monday.",'art,math,music,reading,science'),
"I play {w} with my friends.":fill("I play {w} with my friends.",'basketball,baseball,hockey,tennis'),
"I play {w}.":fill("I play {w}.",'basketball,baseball,hockey,tennis'),
"You don't {w} the ball in soccer.":own(`
catch: You don't catch the ball in soccer.
throw: You don't throw the ball in soccer.
bounce: You bounce the ball in basketball.
kick: You kick the ball in soccer.
jump: You don't jump in tennis.
hit: You hit the ball in tennis.`),
"You don't {w}.":own(`
kick: You don't kick the ball in tennis.
catch: You catch the ball in baseball.
throw: You throw the ball in basketball.
bounce: You don't bounce the ball in soccer.
jump: You jump in basketball.`),
"That {w} grows carrots.":own(`
farmer: That farmer grows carrots.
builder: That builder builds houses.
doctor: That doctor helps people.
drive: My dad drives a taxi.
score goals: That soccer player scores goals.`),
"He doesn't {w} oranges.":own(`
farmer: A farmer doesn't drive a taxi.
builder: A builder doesn't grow carrots.
doctor: A doctor doesn't build houses.
drive: He doesn't drive a bus.
score goals: He doesn't score goals.`),
"She doesn't {w} me.":own(`
doctor: She's a doctor. She helps me.
build: She doesn't build houses.
drive: She doesn't drive a taxi.
farmer: She's a farmer. She grows apples.`),
"Does Paul {w} a lot of building bricks? Yes, he does.":own(`
build: Does he build houses? Yes, he does.
drive: Does he drive a taxi? No, he doesn't.
score goals: Does he score goals? Yes, he does.
farmer: Does a farmer grow carrots? Yes, he does.
doctor: Does a doctor help people? Yes, she does.`),
"There's a {w}.":own(`
burger: There's a burger.
egg: There's an egg.
mango: There's a mango.
pear: There's a pear.
sausage: There's a sausage.
cheese: There's some cheese.
juice: There's some juice.
grapes: There are some grapes.
fries: There are some fries.
beans: There are some beans.`),
"There isn't any {w}.":own(`
cheese: There isn't any cheese.
juice: There isn't any juice.
chicken: There isn't any chicken.
money: There isn't any money.
grapes: There aren't any grapes.
fries: There aren't any fries.
beans: There aren't any beans.`),
"What is she doing? She's enjoying the {w}.":own(`
dance: What is she doing? She's dancing.
eat: What is she doing? She's eating a cake.
drink: What is she doing? She's drinking lemonade.
hold: What is he doing? He's holding a balloon.
take photos: What is he doing? He's taking photos.
listen to music: What is she doing? She's listening to music.`),
"Is the {w} eating? Yes, it is.":own(`
elephant: Is the elephant eating? Yes, it is.
monkey: Is the monkey eating? Yes, it is.
giraffe: Is the giraffe eating? Yes, it is.
crocodile: Is the crocodile sleeping? No, it isn't.
hippo: Is the hippo eating? Yes, it is.
lion: Is the lion sleeping? Yes, it is.
tiger: Is the tiger running? Yes, it is.
zebra: Is the zebra running? No, it isn't.
snake: Is the snake sleeping? Yes, it is.`),
"What's the weather like? It's {w}.":fill("What's the weather like? It's {w}.",'cloudy,cold,hot,raining,snowing,sunny,windy'),
"Don't {w} your umbrella.":own(`
raining: It's raining. Don't forget your umbrella.
snowing: It's snowing. Don't forget your scarf.
cold: It's cold. Don't forget your coat.
wear a coat: It's cold. Wear a coat.
put on a scarf: It's cold. Put on a scarf.
bring an umbrella: It's raining. Bring an umbrella.`),
"How do you {w}? I go by bus.":own(`
get to school: How do you get to school? I go by bus.
come home: How do you come home? I go by car.
ride a bike: How do you get to school? I ride a bike.
car: How do you get to school? I go by car.
motorcycle: How do you come home? I go by motorcycle.
plane: How do you get there? I go by plane.
ship: How do you get there? I go by ship.`),
"I wasn't {w}.":fill("I wasn't {w}.",'loud,naughty,quiet,silly').concat(own(`
clean: I was clean.
dirty: I was dirty.
scary: It wasn't scary.`))};
/* kinds of words, for a lesson that has no sentence pattern of its own */
const set=s=>new Set(s.split(','));
const VERB=set('run,sit,nod,dance,drink,eat,hold,sing,swim,sleep,jump,kick,throw,catch,bounce,build,drive,help,fly a kite,make a cake,paint a picture,play a game,play soccer,read a book,sing a song,write a story,listen to music,take photos,do homework,eat breakfast,eat dinner,eat lunch,get dressed,get up,go to bed,take a bath,score goals,ride a bike,get to school,come home,bring an umbrella,put on a scarf,wear a coat,breathe,hit,slide');
const ADJ=set('hot,cold,cloudy,raining,snowing,sunny,windy,clean,dirty,loud,naughty,quiet,scary,silly,big,little,new,old,tiny,happy,funny,fast,slow,black');
const MASS=set('bread,milk,cheese,water,juice,rice,money,paper,homework,music,hair,food,lemonade,candy,art,math,reading,science,gym,English,PE,basketball,baseball,hockey,tennis,yogurt,jam,lunch,computers');
const PLUR=set('jeans,pants,shoes,socks,boots,gloves,flippers,markers,building bricks,beans,fries,grapes,robots,stairs');
const PERSON=set('mom,dad,grandpa,grandma,aunt,uncle,cousin,leg,foot,mouth,head,ear,arm,hand,face,body,friend,classmate,teacher,house,home,bedroom,kitchen,bathroom,living room');
const NONE=set('me,this,yes,middle,real,model,fun,favorite,fantastic,great,terrible,different,easy,team,cool,borrow,grade,inside,outside,get,put,enjoy,forget,arc,bright,look up,go through,sky,healthy,month,ready,kind,smart,schoolwork,owner,gang,cartoon,famous,grown-up,talent,thursday,job,use,work,young,find,hurt,love,wait,stop,grow,six,talk,eye,town center,rainbow,floor,wall,sink,sleep,street,trip,poster,class,festival,insect,raindrop,skeleton,museum,pet,soccer player,taxi driver');
function plain(w,i){const k=w.toLowerCase();if(NONE.has(k)||NONE.has(w))return null;
 const g=VERB.has(k)?['I can '+w+'.']:ADJ.has(k)?["It's "+w+'.']:MASS.has(k)||MASS.has(w)?['I like '+w+'.',"I don't like "+w+'.']:PLUR.has(k)?['I like these '+w+'.','These are '+w+'.']:PERSON.has(k)?['This is my '+w+'.']:['This is '+an(w)+'.','I can see '+an(w)+'.',"It's "+an(w)+'.','Is it '+an(w)+'? Yes, it is.'];
 return g[i%g.length]}
root.LessonSentences={BANK,plain,an};
if(typeof module!=='undefined'&&module.exports)module.exports=root.LessonSentences;
})(typeof window!=='undefined'?window:globalThis);
