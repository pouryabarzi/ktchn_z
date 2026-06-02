// ktchn-z Authentication Utility
// Manages user login state and access control

// Check if user is authenticated
function isAuthenticated() {
  return localStorage.getItem('ktchnz_user') !== null;
}

// Get current user info
function getCurrentUser() {
  const user = localStorage.getItem('ktchnz_user');
  return user ? JSON.parse(user) : null;
}

// Get current user role
function getUserRole() {
  const user = getCurrentUser();
  return user ? user.role : null;
}

// Log user out
function logout() {
  localStorage.removeItem('ktchnz_user');
  window.location.href = 'signup.html';
}

// Account storage helpers
function getStoredAccounts() {
  const accounts = localStorage.getItem('ktchnz_accounts');
  return accounts ? JSON.parse(accounts) : [];
}

function saveStoredAccounts(accounts) {
  localStorage.setItem('ktchnz_accounts', JSON.stringify(accounts));
}

function isStrongPassword(password) {
  return password.length >= 8 && /[A-Z]/.test(password) && /[a-z]/.test(password) && /[0-9]/.test(password);
}

function registerUser(account) {
  const accounts = getStoredAccounts();
  const email = account.email ? account.email.trim().toLowerCase() : '';
  const password = account.password || '';
  const role = account.role || 'customer';

  if (!email || !password) {
    return { success: false, message: 'Email and password are required.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, message: 'Please provide a valid email address.' };
  }
  if (!isStrongPassword(password)) {
    return { success: false, message: 'Password must be at least 8 characters and include uppercase, lowercase, and a number.' };
  }
  if (accounts.some(function(existing) {
    return existing.email === email && existing.role === role;
  })) {
    return { success: false, message: 'An account with that email and role already exists.' };
  }

  const user = {
    role: role,
    email: email,
    password: password,
    name: account.name || '',
    profile: account.profile || {},
    createdAt: new Date().toISOString()
  };
  accounts.push(user);
  saveStoredAccounts(accounts);
  setUserLoggedIn(user);
  return { success: true, user: user };
}

function authenticateUser(email, password, role) {
  const accounts = getStoredAccounts();
  const normalizedEmail = email ? email.trim().toLowerCase() : '';
  if (role) {
    const roleMatch = accounts.find(function(account) {
      return account.email === normalizedEmail && account.password === password && account.role === role;
    });
    if (roleMatch) {
      return roleMatch;
    }
  }
  return accounts.find(function(account) {
    return account.email === normalizedEmail && account.password === password;
  }) || null;
}

function getAccountByEmailAndRole(email, role) {
  if (!email || !role) {
    return null;
  }
  const normalizedEmail = email.trim().toLowerCase();
  return getStoredAccounts().find(function(account) {
    return account.email === normalizedEmail && account.role === role;
  }) || null;
}

function getCurrentUserAccount() {
  const current = getCurrentUser();
  if (!current || !current.email || !current.role) {
    return null;
  }
  return getAccountByEmailAndRole(current.email, current.role);
}

function updateCurrentUserProfile(profileUpdates) {
  const current = getCurrentUser();
  if (!current || !current.email || !current.role) {
    return { success: false, message: 'You must be signed in to save your profile.' };
  }
  const accounts = getStoredAccounts();
  const normalizedEmail = current.email.trim().toLowerCase();
  const index = accounts.findIndex(function(account) {
    return account.email === normalizedEmail && account.role === current.role;
  });
  if (index === -1) {
    return { success: false, message: 'Account not found.' };
  }
  accounts[index].profile = Object.assign({}, accounts[index].profile || {}, profileUpdates);
  if (profileUpdates.name) {
    accounts[index].name = profileUpdates.name;
  }
  saveStoredAccounts(accounts);
  return { success: true, user: accounts[index] };
}

function switchAccountToRole(targetRole) {
  const current = getCurrentUser();
  if (!current || !current.email) {
    window.location.href = 'signup.html';
    return;
  }
  const email = current.email.trim().toLowerCase();
  const existingAccount = getAccountByEmailAndRole(email, targetRole);
  if (existingAccount) {
    setUserLoggedIn(existingAccount);
    window.location.href = targetRole === 'chef' ? 'chef-experience.html' : 'customer-experience.html';
    return;
  }
  const signupPage = targetRole === 'chef' ? 'signup-chef.html' : 'signup-customer.html';
  window.location.href = signupPage + '?email=' + encodeURIComponent(email) + '&switch=true';
}

function getRoleExperiencePage(role) {
  return role === 'chef' ? 'chef-experience.html' : 'customer-experience.html';
}

function getRoleSetupPage(role) {
  return role === 'chef' ? 'chef-profile-setup.html' : 'customer-profile.html';
}

function getCart() {
  const cart = localStorage.getItem('ktchnz_cart');
  return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
  localStorage.setItem('ktchnz_cart', JSON.stringify(cart));
}

function addToCart(item) {
  const cart = getCart();
  cart.push(item);
  saveCart(cart);
  return cart;
}

function getStoredOrders() {
  const orders = localStorage.getItem('ktchnz_orders');
  return orders ? JSON.parse(orders) : [];
}

function saveStoredOrders(orders) {
  localStorage.setItem('ktchnz_orders', JSON.stringify(orders));
}

function addOrder(order) {
  const orders = getStoredOrders();
  orders.push(order);
  saveStoredOrders(orders);
  return order;
}

function getCurrentUserOrders() {
  const currentUser = getCurrentUser();
  if (!currentUser || !currentUser.email) {
    return [];
  }
  const normalizedEmail = currentUser.email.trim().toLowerCase();
  return getStoredOrders().filter(function(order) {
    return order.customerEmail === normalizedEmail;
  });
}

function getCurrentUserFavoriteChefs() {
  const account = getCurrentUserAccount();
  if (!account || !account.profile) {
    return [];
  }
  return Array.isArray(account.profile.favoriteChefs) ? account.profile.favoriteChefs : [];
}

function setCurrentUserFavoriteChefs(favoriteChefIds) {
  return updateCurrentUserProfile({ favoriteChefs: favoriteChefIds });
}

function setUserLoggedIn(userOrRole) {
  let userData;
  if (typeof userOrRole === 'string') {
    userData = {
      role: userOrRole,
      loginTime: new Date().toISOString()
    };
  } else {
    userData = {
      role: userOrRole.role,
      email: userOrRole.email,
      name: userOrRole.name || '',
      loginTime: new Date().toISOString()
    };
  }
  localStorage.setItem('ktchnz_user', JSON.stringify(userData));
}

// Require authentication (redirect if not logged in)
function requireAuth() {
  if (!isAuthenticated()) {
    window.location.href = 'signup.html';
  }
}

// Require specific role (redirect if wrong role or not logged in)
function requireRole(requiredRole) {
  if (!isAuthenticated()) {
    window.location.href = 'signup.html';
  }
  const role = getUserRole();
  if (role !== requiredRole) {
    // If user has wrong role, redirect to appropriate experience page
    if (role === 'customer') {
      window.location.href = 'customer-experience.html';
    } else if (role === 'chef') {
      window.location.href = 'chef-experience.html';
    } else {
      window.location.href = 'signup.html';
    }
  }
}

// Add logout button to navigation if user is logged in
function updateNavForAuth() {
  if (isAuthenticated()) {
    const user = getCurrentUser();
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
      // Remove the "Sign up / Sign in" link
      const signupLink = navLinks.querySelector('a[href="signup.html"]');
      if (signupLink) {
        signupLink.remove();
      }
      // Add user info and logout button
      const userInfo = document.createElement('span');
      userInfo.style.color = 'var(--muted)';
      userInfo.style.marginLeft = '16px';
      userInfo.style.marginRight = '8px';
      userInfo.textContent = `(${user.role})`;
      navLinks.appendChild(userInfo);
      
      const logoutLink = document.createElement('a');
      logoutLink.href = '#';
      logoutLink.textContent = 'Logout';
      logoutLink.onclick = function(e) {
        e.preventDefault();
        logout();
      };
      navLinks.appendChild(logoutLink);
    }
  }
}

// Call this when page loads
document.addEventListener('DOMContentLoaded', updateNavForAuth);
