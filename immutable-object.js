let state = {
  selected: "apple",
  quantity: 13,
  fruits: ["orange", "apple", "lemon", "banana"],
};

state;
state.selected = "orange";
state.quantity = 5;
state.origin = "imported from Spain";

state;

const newState = {
  ...state,
  selected: "orange",
  quantity: 5,
  origin: "imported from Spain",
};

newState;
state = {
  selected: "apple",
  quantity: 13,
  fruits: ["orange", "apple", "lemon", "banana"],
};
// To remove an object’s property in a mutable way, we will simply call delete:
delete state.quantity;

state;

/*

Removing a property in an immutable way requires a little trick provided by spread’s counterpart rest.
Rest operator is written in the same way as spread - with .... However, the meaning, in this case, is not to spread all the fields,
 but rather remaining on
*/

state = {
  selected: "apple",
  quantity: 13,
  fruits: ["orange", "apple", "lemon", "banana"],
};

// rest operator ...
const { quantity, ...updatedSate } = state;

state;

updatedSate;

// Complex structures

state = {
  selected: 4,
  gang: ["Mike", "Dustin", "Lucas", "Will", "Jane"],
};
