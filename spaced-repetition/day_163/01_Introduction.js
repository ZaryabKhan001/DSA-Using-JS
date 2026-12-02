//? BIT MANIPULATION (BITMASKING)

//? 1. INTRODUCTION
// Bit Manipulation means working directly with the binary bits (0s and 1s)
// of a number.

// A Bitmask is a number whose bits are used as a set of ON/OFF switches.
// Each bit answers one YES/NO question.

// Instead of storing many true/false values separately, we pack all of them
// inside one single integer.

//* Bit Manipulation is fast because the CPU works with bits directly.
// Most bit operations take O(1) time.

//? 2. THE STORY: THE COMMANDER AND THE SOLDIER
// There is a Commander standing on one mountain.
// There is a Soldier standing on another mountain, far away.

// There is no internet, no phone, no radio between them.
// But every day the Commander must tell the Soldier one thing:
// "Should you attack the village of terrosists tomorrow morning or not?"

// So the Commander decides to use a FLARE GUN.
// The flare gun can fire only two colors: RED and GREEN.

// Every night at 10 PM, the Commander fires the flare gun into the sky.
// The Soldier looks at the sky and reads the message.

//   RED   -> Do not Attack the village tomorrow morning.
//   GREEN -> Attack tomorrow morning.

//* Only two colors, so only two possible messages.

//? 3. WHAT IF THE COMMANDER WANTS TO SAY MORE?
// Sometimes "attack" or "don't attack" is not enough.
// The Commander may want to give a more detailed plan for the next morning.

// So the Commander fires TWO flares, one after another.
// Now the ORDER and COLOR of both flares together form the message.

//   1st Flare   2nd Flare   Message
//   GREEN       GREEN       Attack with both plans (full attack).
//   GREEN       RED         Attack with plan 1.
//   RED         GREEN       Attack with plan 2.
//   RED         RED         No attack at all.

//* With 2 flares we can send 4 different messages.

// If the Commander fires THREE flares, the number of messages becomes 8.
//   GGG, GGR, GRG, GRR, RGG, RGR, RRG, RRR

// Every new flare DOUBLES the number of messages.
//   1 flare  -> 2 messages
//   2 flares -> 4 messages
//   3 flares -> 8 messages
//   n flares -> 2^n messages

//? 4. CONNECTING THE STORY TO BITS
// A flare has only two states, just like a bit.

//   RED   -> 1 (ON)
//   GREEN -> 0 (OFF)

// So the flare sequence is nothing but a binary number.

//   Flares       Bits    Decimal
//   GREEN GREEN  00      0
//   GREEN RED    01      1
//   RED   GREEN  10      2
//   RED   RED    11      3

//* The whole flare message is just ONE integer.
// The Commander does not need to send 2 separate answers.
// He sends one number, and every bit inside it carries one answer.

// This one integer is called a MASK (or Bitmask).

//? 5. WHY DO WE NEED BITMASKS?
// Suppose we have 5 items and we want to remember which ones are selected.
// The normal approach uses an array of booleans:
//   [true, false, true, true, false]

// A bitmask stores the same information in a single number:
//   bits:    1 0 1 1 0   (reading from index 0 to index 4)
//   number:  0b01101 = 13

// Benefits:
// 1. Less memory: one integer instead of a whole array.
// 2. Fast operations: checking or changing a bit is O(1).
// 3. Easy to use as a key: a mask is just a number, so it can be stored
//    in a HashMap or used as an index in a DP table.
// 4. Easy to generate all subsets: every number from 0 to 2^n - 1
//    represents one subset of n items.

//? 6. HOW BITS ARE COUNTED
// Bits are counted from RIGHT to LEFT, starting at index 0.

//   Number 13 in binary:  1 1 0 1
//   Bit index:            3 2 1 0

// Bit 0 is the rightmost bit (Least Significant Bit - LSB).
// The leftmost 1 is the Most Significant Bit (MSB).

// The value of bit i is 2^i.
//   13 = 1*(2^3) + 1*(2^2) + 0*(2^1) + 1*(2^0)
//      = 8 + 4 + 0 + 1

//? 7. THE BASIC BIT OPERATORS
// Think of two flare messages fired on two different nights.

//* AND (&) -> 1 only if BOTH bits are 1.
//   0101 & 0011 = 0001
//   "Which flares were RED on BOTH nights?"

//* OR (|) -> 1 if AT LEAST ONE bit is 1.
//   0101 | 0011 = 0111
//   "Which flares were RED on ANY night?"

//* XOR (^) -> 1 if the bits are DIFFERENT.
//   0101 ^ 0011 = 0110
//   "Which flares CHANGED color between the two nights?"

//* NOT (~) -> Flips every bit.
//   ~0101 -> 1010 (in JavaScript, ~x = -(x + 1) because numbers are signed)
//   "Turn every RED into GREEN and every GREEN into RED."

//* LEFT SHIFT (<<) -> Moves bits to the left, adds 0s on the right.
//   1 << 3 = 1000 (8)
//   Shifting left by k is the same as multiplying by 2^k.

//* RIGHT SHIFT (>>) -> Moves bits to the right, drops the rightmost bits.
//   1000 >> 3 = 0001 (1)
//   Shifting right by k is the same as dividing by 2^k (floor).

//? 8. THE FOUR CORE MASK OPERATIONS
// The Soldier needs to READ the flares.
// The Commander needs to SET, CLEAR, or SWITCH the flares.

//* 1. CHECK whether bit i is ON  (Soldier reads flare i)
//   (mask >> i) & 1        -> 1 if ON, 0 if OFF
//   or: (mask & (1 << i)) !== 0

//* 2. SET bit i to ON            (Commander makes flare i RED)
//   mask | (1 << i)

//* 3. CLEAR bit i to OFF         (Commander makes flare i GREEN)
//   mask & ~(1 << i)

//* 4. TOGGLE bit i               (Commander switches flare i's color)
//   mask ^ (1 << i)

//* IMPORTANT:
// (1 << i) is a mask with only bit i ON.
// It is like pointing at ONE specific flare and ignoring the rest.

//? 9. EXAMPLE
// RED = 1, GREEN = 0
// Flare 0 -> attack from the north
// Flare 1 -> attack from the south
// Flare 2 -> bring extra soldiers

const RED = 1;
const NORTH = 0;
const SOUTH = 1;
const BACKUP = 2;

// Commander prepares tonight's message.
let message = 0; // all flares GREEN -> 000

message = message | (RED << NORTH); // 001 -> attack from the north
message = message | (RED << BACKUP); // 101 -> also bring extra soldiers

console.log("Flares (binary):", message.toString(2)); // 101
console.log("Flares (decimal):", message); // 5

// Soldier reads the message.
const isOn = (mask, i) => ((mask >> i) & 1) === 1;

console.log("Attack from north?", isOn(message, NORTH)); // true
console.log("Attack from south?", isOn(message, SOUTH)); // false
console.log("Bring extra soldiers?", isOn(message, BACKUP)); // true

// Commander changes his mind: no extra soldiers.
message = message & ~(1 << BACKUP); // 001
console.log("After clearing backup:", message.toString(2)); // 1

// Commander switches the south flare.
message = message ^ (1 << SOUTH); // 011
console.log("After toggling south:", message.toString(2)); // 11

//? 10. ALL POSSIBLE MESSAGES (ALL SUBSETS)
// With n flares, every number from 0 to 2^n - 1 is one possible message.
// This is the base idea behind generating all subsets using bitmasks.

const n = 2;
for (let mask = 0; mask < 1 << n; mask++) {
  let flares = "";
  for (let i = n - 1; i >= 0; i--) {
    flares += isOn(mask, i) ? "RED " : "GREEN ";
  }
  console.log(mask.toString(2).padStart(n, "0"), "->", flares.trim());
}
// 00 -> GREEN GREEN
// 01 -> GREEN RED
// 10 -> RED GREEN
// 11 -> RED RED

//? 11. KEY TAKEAWAYS
// 1. One flare = one bit. RED = 1, GREEN = 0.
// 2. A sequence of flares = one integer called a mask.
// 3. n bits can represent 2^n different states.
// 4. Use &, |, ^, ~, <<, >> to read and change individual bits in O(1).
// 5. Bitmasks are used for subsets, DP with masks, flags/permissions,
//    and problems like Single Number, Counting Bits, and Power of Two.
