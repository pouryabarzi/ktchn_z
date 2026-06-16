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

const PLATFORM_MENU_CATEGORIES = [
  'Appetizers',
  'Entrées & Mains',
  'Sides',
  'Desserts',
  'Beverages',
  'Salads',
  'Breakfast',
  'Breads',
  'Soups'
];

const CUSTOMER_DIETARY_OPTIONS = [
  'Vegan',
  'Vegetarian',
  'Gluten-Free',
  'Dairy-Free',
  'Halal',
  'Kosher',
  'Keto',
  'Low-Carb'
];

const DEFAULT_CUSTOMER_PROFILE_PHOTO = 'https://via.placeholder.com/160?text=Customer';
const SERVER_API_BASE_URL = typeof window !== 'undefined' && window.SERVER_API_BASE_URL ? window.SERVER_API_BASE_URL : '';
const USE_SERVER_API = typeof window !== 'undefined' && window.location && window.location.protocol.indexOf('http') === 0;

async function apiFetch(path, options) {
  const requestUrl = SERVER_API_BASE_URL ? SERVER_API_BASE_URL.replace(/\/$/, '') + path : path;
  const response = await fetch(requestUrl, options);
  if (!response.ok) {
    const body = await response.text();
    throw new Error('API request failed: ' + response.status + ' ' + body);
  }
  const contentType = response.headers.get('content-type') || '';
  return contentType.includes('application/json') ? response.json() : response.text();
}

async function uploadImageFile(file) {
  if (!file || !USE_SERVER_API) {
    return null;
  }
  const formData = new FormData();
  formData.append('file', file);
  const result = await apiFetch('/api/uploads', {
    method: 'POST',
    body: formData
  });
  return result.url || null;
}

function calculateAge(dobString) {
  if (!dobString) return 0;
  const dob = new Date(dobString);
  if (isNaN(dob.getTime())) return 0;
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age -= 1;
  }
  return age;
}

function isPlatformCategory(name) {
  if (!name || !String(name).trim()) return false;
  const normalized = String(name).trim().toLowerCase();
  return PLATFORM_MENU_CATEGORIES.some(function(category) {
    return category.toLowerCase() === normalized;
  });
}

function getChefAccounts() {
  return getStoredAccounts().filter(function(account) {
    return account.role === 'chef';
  });
}

function getApprovedChefs() {
  return getChefAccounts().filter(function(account) {
    return account.profile && account.profile.approvalStatus === 'Approved';
  });
}

function getPendingChefAccounts() {
  return getChefAccounts().filter(function(account) {
    return account.profile && account.profile.approvalStatus === 'Pending';
  });
}

function getChefAccountByEmail(email) {
  return getAccountByEmailAndRole(email, 'chef');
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

  const profile = Object.assign({}, account.profile || {});
  profile.phoneNumber = profile.phoneNumber || '';
  profile.username = account.username || profile.username || '';
  profile.firstName = profile.firstName || '';
  profile.lastName = profile.lastName || '';
  profile.address = Object.assign({
    street: '',
    apartment: '',
    city: '',
    state: '',
    zip: ''
  }, profile.address || {});
  profile.notificationPreferences = Object.assign({
    push: true,
    sms: false,
    email: true
  }, profile.notificationPreferences || {});
  profile.dietaryPreferences = Array.isArray(profile.dietaryPreferences) ? profile.dietaryPreferences : [];
  profile.favoriteChefs = Array.isArray(profile.favoriteChefs) ? profile.favoriteChefs : [];
  profile.favoriteFoods = Array.isArray(profile.favoriteFoods) ? profile.favoriteFoods : [];
  profile.recentlyViewedFoods = Array.isArray(profile.recentlyViewedFoods) ? profile.recentlyViewedFoods : [];
  profile.savedAddresses = Array.isArray(profile.savedAddresses) ? profile.savedAddresses : [];
  profile.paymentMethods = Array.isArray(profile.paymentMethods) ? profile.paymentMethods : [];
  profile.pickupNotes = profile.pickupNotes || '';

  if (role === 'customer') {
    profile.photoUrl = profile.photoUrl || DEFAULT_CUSTOMER_PROFILE_PHOTO;
  }
  if (role === 'chef') {
    profile.approvalStatus = profile.approvalStatus || 'Pending';
    profile.dateOfBirth = profile.dateOfBirth || '';
    profile.isAgeVerified = Boolean(profile.dateOfBirth && calculateAge(profile.dateOfBirth) >= 18);
  }

  const displayName = account.name || [profile.firstName, profile.lastName].filter(Boolean).join(' ') || '';
  const user = {
    role: role,
    email: email,
    password: password,
    username: account.username || '',
    name: displayName,
    profile: profile,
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
  const updatedProfile = Object.assign({}, accounts[index].profile || {}, profileUpdates);
  if (accounts[index].role === 'chef' && updatedProfile.approvalStatus !== 'Approved') {
    updatedProfile.approvalStatus = 'Pending';
  }
  accounts[index].profile = updatedProfile;
  if (profileUpdates.name) {
    accounts[index].name = profileUpdates.name;
  }
  if (profileUpdates.username) {
    accounts[index].username = profileUpdates.username;
  }
  saveStoredAccounts(accounts);
  return { success: true, user: accounts[index] };
}

function isProfileComplete(account) {
  if (!account || !account.profile) {
    return false;
  }
  if (account.role === 'chef') {
    return Boolean(String(account.profile.bio || '').trim() && String(account.profile.specialties || '').trim());
  }
  if (account.role === 'customer') {
    return Boolean(String(account.profile.favoriteCuisines || account.profile.pickupLocation || '').trim());
  }
  return true;
}

function redirectToRoleSetupIfIncomplete(role) {
  const current = getCurrentUserAccount();
  if (!current || current.role !== role) {
    return;
  }
  if (!isProfileComplete(current)) {
    window.location.href = getRoleSetupPage(role);
  }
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
    if (!isProfileComplete(existingAccount)) {
      window.location.href = getRoleSetupPage(targetRole);
    } else {
      window.location.href = targetRole === 'chef' ? 'chef-experience.html' : 'customer-experience.html';
    }
    return;
  }

  const currentAccount = getCurrentUserAccount();
  if (currentAccount && currentAccount.password) {
    const autoRegisterResult = registerUser({
      role: targetRole,
      email: email,
      password: currentAccount.password,
      name: currentAccount.name || '',
      profile: {}
    });

    if (autoRegisterResult.success) {
      window.location.href = getRoleSetupPage(targetRole);
      return;
    }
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
  // If the item references a chef menu entry, decrement its stock
  if (item && item.categoryId && item.itemId) {
    const qty = typeof item.quantity !== 'undefined' ? Number(item.quantity) : 1;
    const dec = decrementChefMenuItemStock(item.categoryId, item.itemId, qty, item.chefEmail);
    if (!dec.success) {
      return { success: false, message: dec.message };
    }
  }
  cart.push(item);
  saveCart(cart);
  return { success: true, cart: cart };
}

function getStoredOrders() {
  const orders = localStorage.getItem('ktchnz_orders');
  return orders ? JSON.parse(orders) : [];
}

function saveStoredOrders(orders) {
  localStorage.setItem('ktchnz_orders', JSON.stringify(orders));
}

function getLastOrder() {
  const order = localStorage.getItem('ktchnz_last_order');
  return order ? JSON.parse(order) : null;
}

function saveLastOrder(order) {
  localStorage.setItem('ktchnz_last_order', JSON.stringify(order));
}

function addOrder(order) {
  const orders = getStoredOrders();
  orders.push(order);
  saveStoredOrders(orders);
  saveLastOrder(order);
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
  return updateCurrentUserProfile({ favoriteChefs: Array.isArray(favoriteChefIds) ? favoriteChefIds : [] });
}

function getCurrentUserFavoriteFoods() {
  const account = getCurrentUserAccount();
  if (!account || !account.profile) {
    return [];
  }
  return Array.isArray(account.profile.favoriteFoods) ? account.profile.favoriteFoods : [];
}

function setCurrentUserFavoriteFoods(favoriteFoods) {
  return updateCurrentUserProfile({ favoriteFoods: Array.isArray(favoriteFoods) ? favoriteFoods : [] });
}

function addCurrentUserFavoriteFood(food) {
  if (!food || !food.id) {
    return { success: false, message: 'A valid food item is required.' };
  }
  const current = getCurrentUserFavoriteFoods();
  const existingIndex = current.findIndex(function(item) { return item.id === food.id && item.chefEmail === food.chefEmail; });
  if (existingIndex !== -1) {
    return { success: true, message: 'This item is already in favorites.' };
  }
  current.unshift(food);
  if (current.length > 20) current.length = 20;
  return setCurrentUserFavoriteFoods(current);
}

function getCurrentUserRecentlyViewedFoods() {
  const account = getCurrentUserAccount();
  if (!account || !account.profile) {
    return [];
  }
  return Array.isArray(account.profile.recentlyViewedFoods) ? account.profile.recentlyViewedFoods : [];
}

function addCurrentUserRecentlyViewedFood(food) {
  if (!food || !food.id) {
    return { success: false, message: 'A valid food item is required.' };
  }
  const current = getCurrentUserRecentlyViewedFoods();
  const filtered = current.filter(function(item) { return item.id !== food.id || item.chefEmail !== food.chefEmail; });
  filtered.unshift(food);
  if (filtered.length > 12) {
    filtered.length = 12;
  }
  return updateCurrentUserProfile({ recentlyViewedFoods: filtered });
}

function getCurrentUserSavedAddresses() {
  const account = getCurrentUserAccount();
  if (!account || !account.profile) {
    return [];
  }
  return Array.isArray(account.profile.savedAddresses) ? account.profile.savedAddresses : [];
}

function addCurrentUserSavedAddress(address) {
  if (!address || !address.street) {
    return { success: false, message: 'Address is required.' };
  }
  const current = getCurrentUserSavedAddresses();
  current.unshift(address);
  if (current.length > 8) {
    current.length = 8;
  }
  return updateCurrentUserProfile({ savedAddresses: current });
}

function getCurrentUserPaymentMethods() {
  const account = getCurrentUserAccount();
  if (!account || !account.profile) {
    return [];
  }
  return Array.isArray(account.profile.paymentMethods) ? account.profile.paymentMethods : [];
}

function addCurrentUserPaymentMethod(paymentMethod) {
  if (!paymentMethod || !paymentMethod.id) {
    return { success: false, message: 'Payment method is required.' };
  }
  const current = getCurrentUserPaymentMethods();
  const exists = current.some(function(method) { return method.id === paymentMethod.id; });
  if (!exists) {
    current.unshift(paymentMethod);
    if (current.length > 5) current.length = 5;
  }
  return updateCurrentUserProfile({ paymentMethods: current });
}

function getCurrentUserOrderCount() {
  return getCurrentUserOrders().length;
}

function getCurrentUserReviewsWritten() {
  return getCurrentUserOrders().filter(function(order) {
    return order.review && order.review.submitted;
  }).length;
}

function getOrderById(orderId) {
  if (!orderId) return null;
  return getStoredOrders().find(function(order) {
    return String(order.orderId) === String(orderId);
  }) || null;
}

function getOrderStatusLabel(status) {
  switch (status) {
    case 'Order Received':
      return 'Chef has received your order.';
    case 'Accepted':
      return 'Chef accepted your order.';
    case 'Preparing':
      return 'Chef is preparing your meal.';
    case 'Ready for pickup':
      return 'Your order is ready for pickup.';
    case 'Completed':
      return 'Order completed successfully.';
    default:
      return 'Order status is being updated.';
  }
}

function updateOrderStatus(orderId, newStatus) {
  if (!orderId || !newStatus) {
    return { success: false, message: 'Order id and status are required.' };
  }
  const orders = getStoredOrders();
  const index = orders.findIndex(function(order) { return String(order.orderId) === String(orderId); });
  if (index === -1) {
    return { success: false, message: 'Order not found.' };
  }
  const order = orders[index];
  order.status = newStatus;
  if (!Array.isArray(order.statusHistory)) {
    order.statusHistory = [];
  }
  order.statusHistory.push({ status: newStatus, note: getOrderStatusLabel(newStatus), createdAt: new Date().toISOString() });
  orders[index] = order;
  saveStoredOrders(orders);
  return { success: true, order: order };
}

function addOrderReview(orderId, review) {
  if (!orderId || !review || !review.ratings) {
    return { success: false, message: 'Order id and review ratings are required.' };
  }
  const orders = getStoredOrders();
  const index = orders.findIndex(function(order) { return String(order.orderId) === String(orderId); });
  if (index === -1) {
    return { success: false, message: 'Order not found.' };
  }
  const order = orders[index];
  order.review = Object.assign({}, review, { submitted: true, submittedAt: new Date().toISOString() });
  orders[index] = order;
  saveStoredOrders(orders);
  return { success: true, order: order };
}

function reorderOrder(orderId) {
  const order = getOrderById(orderId);
  if (!order || !Array.isArray(order.items)) {
    return { success: false, message: 'Order not found or has no items.' };
  }
  const cart = order.items.map(function(item) {
    return {
      chefEmail: item.chefEmail,
      categoryId: item.categoryId,
      itemId: item.itemId,
      title: item.title,
      price: item.price,
      quantity: item.quantity || 1
    };
  });
  saveCart(cart);
  return { success: true };
}

function getCurrentChefMenu() {
  const account = getCurrentUserAccount();
  if (!account || account.role !== 'chef' || !account.profile) {
    return [];
  }
  return Array.isArray(account.profile.menu) ? account.profile.menu : [];
}

function saveCurrentChefMenu(menu) {
  return updateCurrentUserProfile({ menu: Array.isArray(menu) ? menu : [] });
}

function generateUniqueId(prefix) {
  return prefix + '-' + Math.random().toString(36).substr(2, 8) + '-' + Date.now().toString(36);
}

function addChefMenuCategory(name) {
  if (!name || !name.trim()) {
    return { success: false, message: 'Category name is required.' };
  }
  const menu = getCurrentChefMenu();
  if (menu.some(function(category) { return category.name.trim().toLowerCase() === name.trim().toLowerCase(); })) {
    return { success: false, message: 'A category with that name already exists.' };
  }
  menu.push({ id: generateUniqueId('cat'), name: name.trim(), items: [] });
  return saveCurrentChefMenu(menu);
}

function removeChefMenuCategory(categoryId) {
  if (!categoryId) {
    return { success: false, message: 'Category id is required.' };
  }
  const menu = getCurrentChefMenu().filter(function(category) {
    return category.id !== categoryId;
  });
  return saveCurrentChefMenu(menu);
}

function addChefMenuItem(categoryId, item) {
  if (!categoryId || !item || !item.title || !item.price) {
    return { success: false, message: 'Category, title, and price are required.' };
  }
  const menu = getCurrentChefMenu();
  const category = menu.find(function(category) { return category.id === categoryId; });
  if (!category) {
    return { success: false, message: 'Category not found.' };
  }
  const photoUrls = Array.isArray(item.photoUrls) ? item.photoUrls.map(function(url) { return String(url).trim(); }).filter(Boolean).slice(0, 5) : [];
  const videoUrl = item.videoUrl ? String(item.videoUrl).trim() : '';
  const newItem = {
    id: generateUniqueId('item'),
    title: item.title.trim(),
    description: item.description ? item.description.trim() : '',
    ingredients: item.ingredients ? item.ingredients.trim() : '',
    temperature: item.temperature ? item.temperature.trim() : '',
    consumptionInstructions: item.consumptionInstructions ? item.consumptionInstructions.trim() : '',
    glutenFree: !!item.glutenFree,
    quantity: typeof item.quantity !== 'undefined' ? Number(item.quantity) : 0,
    lowStockThreshold: typeof item.lowStockThreshold !== 'undefined' ? Number(item.lowStockThreshold) : 5,
    calories: typeof item.calories !== 'undefined' ? Number(item.calories) : 0,
    price: item.price.trim(),
    photoUrls: photoUrls,
    videoUrl: videoUrl
  };
  // default active state and thumbnail
  newItem.active = typeof item.active !== 'undefined' ? !!item.active : true;
  newItem.thumbnail = photoUrls.length ? photoUrls[0] : (item.thumbnail || '');
  category.items.push(newItem);
  return saveCurrentChefMenu(menu);
}

function updateChefMenuItem(categoryId, itemId, updates) {
  if (!categoryId || !itemId || !updates) {
    return { success: false, message: 'Category, item, and update data are required.' };
  }
  const menu = getCurrentChefMenu();
  const category = menu.find(function(category) { return category.id === categoryId; });
  if (!category) {
    return { success: false, message: 'Category not found.' };
  }
  const item = category.items.find(function(menuItem) { return menuItem.id === itemId; });
  if (!item) {
    return { success: false, message: 'Menu item not found.' };
  }
  item.title = updates.title ? updates.title.trim() : item.title;
  item.description = updates.description ? updates.description.trim() : item.description;
  item.quantity = typeof updates.quantity !== 'undefined' ? Number(updates.quantity) : item.quantity;
  item.lowStockThreshold = typeof updates.lowStockThreshold !== 'undefined' ? Number(updates.lowStockThreshold) : item.lowStockThreshold;
  item.calories = typeof updates.calories !== 'undefined' ? Number(updates.calories) : item.calories;
  item.ingredients = updates.ingredients ? updates.ingredients.trim() : item.ingredients;
  item.temperature = updates.temperature ? updates.temperature.trim() : item.temperature;
  item.consumptionInstructions = typeof updates.consumptionInstructions !== 'undefined' ? updates.consumptionInstructions.trim() : item.consumptionInstructions;
  item.glutenFree = typeof updates.glutenFree !== 'undefined' ? !!updates.glutenFree : item.glutenFree;
  item.price = updates.price ? updates.price.trim() : item.price;
  if (Array.isArray(updates.photoUrls)) {
    item.photoUrls = updates.photoUrls.map(function(url) { return String(url).trim(); }).filter(Boolean).slice(0, 5);
  }
  if (typeof updates.active !== 'undefined') {
    item.active = !!updates.active;
  }
  if (typeof updates.thumbnail !== 'undefined') {
    item.thumbnail = updates.thumbnail ? String(updates.thumbnail).trim() : (item.photoUrls && item.photoUrls.length ? item.photoUrls[0] : '');
  }
  if (typeof updates.videoUrl !== 'undefined') {
    item.videoUrl = updates.videoUrl ? String(updates.videoUrl).trim() : '';
  }
  return saveCurrentChefMenu(menu);
}

function findChefMenuItem(categoryId, itemId, chefEmail) {
  const chefAccount = chefEmail ? getAccountByEmailAndRole(chefEmail, 'chef') : getCurrentUserAccount();
  if (!chefAccount || !chefAccount.profile) {
    return null;
  }
  const menu = Array.isArray(chefAccount.profile.menu) ? chefAccount.profile.menu : [];
  const category = menu.find(function(c) { return c.id === categoryId; });
  if (!category) return null;
  const item = category.items.find(function(i) { return i.id === itemId; });
  return { category: category, item: item };
}

function decrementChefMenuItemStock(categoryId, itemId, qty, chefEmail) {
  qty = Number(qty) || 1;
  // target chef account
  let accounts = getStoredAccounts();
  let accountIndex = -1;
  if (chefEmail) {
    accountIndex = accounts.findIndex(function(a) { return a.email === chefEmail && a.role === 'chef'; });
  } else {
    const current = getCurrentUserAccount();
    if (current && current.role === 'chef') {
      accountIndex = accounts.findIndex(function(a) { return a.email === current.email && a.role === 'chef'; });
    }
  }
  if (accountIndex === -1) return { success: false, message: 'Category not found.' };
  const account = accounts[accountIndex];
  const menu = Array.isArray(account.profile.menu) ? account.profile.menu : [];
  const category = menu.find(function(c) { return c.id === categoryId; });
  if (!category) return { success: false, message: 'Category not found.' };
  const item = category.items.find(function(i) { return i.id === itemId; });
  if (!item) return { success: false, message: 'Menu item not found.' };
  if (typeof item.quantity === 'undefined') item.quantity = 0;
  if (item.quantity < qty) return { success: false, message: 'Not enough stock available.' };
  item.quantity = item.quantity - qty;
  accounts[accountIndex].profile.menu = menu;
  saveStoredAccounts(accounts);
  return { success: true };
}

function incrementChefMenuItemStock(categoryId, itemId, qty, chefEmail) {
  qty = Number(qty) || 1;
  let accounts = getStoredAccounts();
  let accountIndex = -1;
  if (chefEmail) {
    accountIndex = accounts.findIndex(function(a) { return a.email === chefEmail && a.role === 'chef'; });
  } else {
    const current = getCurrentUserAccount();
    if (current && current.role === 'chef') {
      accountIndex = accounts.findIndex(function(a) { return a.email === current.email && a.role === 'chef'; });
    }
  }
  if (accountIndex === -1) return { success: false, message: 'Category not found.' };
  const account = accounts[accountIndex];
  const menu = Array.isArray(account.profile.menu) ? account.profile.menu : [];
  const category = menu.find(function(c) { return c.id === categoryId; });
  if (!category) return { success: false, message: 'Category not found.' };
  const item = category.items.find(function(i) { return i.id === itemId; });
  if (!item) return { success: false, message: 'Menu item not found.' };
  if (typeof item.quantity === 'undefined') item.quantity = 0;
  item.quantity = item.quantity + qty;
  accounts[accountIndex].profile.menu = menu;
  saveStoredAccounts(accounts);
  return { success: true };
}

function removeChefMenuItem(categoryId, itemId) {
  if (!categoryId || !itemId) {
    return { success: false, message: 'Category and item are required.' };
  }
  const menu = getCurrentChefMenu().map(function(category) {
    if (category.id !== categoryId) {
      return category;
    }
    return Object.assign({}, category, {
      items: category.items.filter(function(item) {
        return item.id !== itemId;
      })
    });
  });
  return saveCurrentChefMenu(menu);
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
