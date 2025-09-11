// Fix for fs.F_OK deprecation warning
// This file provides constants that match the Node.js fs module constants

const constants = {
  F_OK: 0,
  R_OK: 4,
  W_OK: 2,
  X_OK: 1
};

export default constants;