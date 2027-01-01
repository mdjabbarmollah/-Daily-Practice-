const userName = 'admin';
const userPassword = 'admin123';

const AdminUserName = 'admin';  
const AdminPassword = 'admin123';
const UserUserName = 'user';
const UserUserPassword = 'user123';
const isAdminLoggedIn = (userName === AdminUserName && userPassword === AdminPassword);
const isUserLoggedIn = (userName === UserUserName && userPassword === UserUserPassword);
const isLoggedIn = isAdminLoggedIn || isUserLoggedIn;
if(!isLoggedIn) {
  console.log('Access denied. Please log in.');
} else {
  const messege = isAdminLoggedIn? "welcome Admin!":"welcome User!";
  console.log(messege);
}