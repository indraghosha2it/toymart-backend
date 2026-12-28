
// // utils/pdfGenerator.js - Nishita's Creation branding
// // CommonJS (server-side) version
// const { jsPDF } = require('jspdf');
// require('jspdf-autotable');
// const fs = require('fs');
// const path = require('path');

// // Helper function to format currency (BDT)
// const formatPrice = (price) => {
//   return new Intl.NumberFormat('en-BD', {
//     style: 'currency',
//     currency: 'BDT',
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2
//   }).format(price || 0);
// };

// // Helper function to format date
// const formatDate = (dateString) => {
//   const date = new Date(dateString);
//   return date.toLocaleDateString('en-BD', {
//     year: 'numeric',
//     month: 'short',
//     day: 'numeric',
//     hour: '2-digit',
//     minute: '2-digit'
//   });
// };

// // ========== NISHITA'S COLORS - RED / BLACK / WHITE THEME ==========
// const COLORS = {
//   primary: '#CF1B34',
//   primaryLight: '#e33a52',
//   primaryDark: '#a81428',
//   secondary: '#1a1a1a',
//   accent: '#6b6b6b',
//   blush: '#e6e4d8',
//   white: '#FFFFFF',
//   lightGray: '#F2F1E6',
//   border: '#e6e4d8',
//   text: '#1a1a1a',
//   textLight: '#333333',
//   textMuted: '#9a9a9a',
//   paid: '#4c8a5b',
//   unpaid: '#a81428',
//   partial: '#b8860b'
// };

// // ========== GET COLOR HEX ==========
// const getColorHex = (color) => {
//   if (!color) return '#CCCCCC';
//   if (color.startsWith('#')) return color;

//   const colorMap = {
//     'red': '#FF0000', 'blue': '#0000FF', 'green': '#00FF00', 'yellow': '#FFFF00',
//     'black': '#000000', 'white': '#FFFFFF', 'gray': '#808080', 'grey': '#808080',
//     'orange': '#FFA500', 'purple': '#800080', 'pink': '#FFC0CB', 'brown': '#A52A2A',
//     'cyan': '#00FFFF', 'magenta': '#FF00FF', 'lime': '#00FF00', 'maroon': '#800000',
//     'navy': '#000080', 'olive': '#808000', 'teal': '#008080', 'silver': '#C0C0C0',
//     'gold': '#FFD700', 'coral': '#FF7F50', 'crimson': '#DC143C', 'indigo': '#4B0082',
//     'lavender': '#E6E6FA', 'salmon': '#FA8072', 'tan': '#D2B48C', 'violet': '#EE82EE',
//     'turquoise': '#40E0D0', 'beige': '#F5F5DC', 'chocolate': '#D2691E', 'fuchsia': '#FF00FF',
//     'ivory': '#FFFFF0', 'khaki': '#F0E68C', 'moccasin': '#FFE4B5', 'orchid': '#DA70D6',
//     'peach': '#FFDAB9', 'plum': '#DDA0DD', 'rose': '#FF007F', 'ruby': '#E0115F',
//     'sapphire': '#0F52BA', 'scarlet': '#FF2400', 'sky blue': '#87CEEB', 'skyblue': '#87CEEB',
//     'spring green': '#00FF7F', 'springgreen': '#00FF7F', 'steel blue': '#4682B4',
//     'steelblue': '#4682B4', 'tomato': '#FF6347', 'wheat': '#F5DEB3',
//     'midnight blue': '#191970', 'midnightblue': '#191970', 'dark blue': '#00008B',
//     'darkblue': '#00008B', 'dark green': '#006400', 'darkgreen': '#006400',
//     'dark red': '#8B0000', 'darkred': '#8B0000', 'dark gray': '#A9A9A9',
//     'darkgray': '#A9A9A9', 'light blue': '#ADD8E6', 'lightblue': '#ADD8E6',
//     'light green': '#90EE90', 'lightgreen': '#90EE90', 'light gray': '#D3D3D3',
//     'lightgray': '#D3D3D3', 'light pink': '#FFB6C1', 'lightpink': '#FFB6C1',
//     'dark pink': '#FF1493', 'darkpink': '#FF1493',
//   };

//   const lowerColor = color.toLowerCase().trim();
//   if (colorMap[lowerColor]) return colorMap[lowerColor];

//   for (const [key, value] of Object.entries(colorMap)) {
//     if (lowerColor.includes(key) || key.includes(lowerColor)) return value;
//   }

//   return '#CCCCCC';
// };

// // ========== LOAD LOCAL IMAGE FROM DISK ==========
// const loadLocalImageToBase64 = (imagePath) => {
//   try {
//     const possiblePaths = [
//       path.join(process.cwd(), 'public', 'logo.png'),
//       path.join(process.cwd(), 'logo.png'),
//       path.join(__dirname, '../../public/logo.png'),
//       path.join(__dirname, '../public/logo.png')
//     ];

//     for (const fullPath of possiblePaths) {
//       if (fs.existsSync(fullPath)) {
//         console.log('📁 Logo found at:', fullPath);
//         const imageBuffer = fs.readFileSync(fullPath);
//         const base64 = imageBuffer.toString('base64');
//         const ext = path.extname(fullPath).toLowerCase();
//         const mimeType = ext === '.png' ? 'image/png' :
//                         ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' :
//                         ext === '.svg' ? 'image/svg+xml' : 'image/png';
//         return `data:${mimeType};base64,${base64}`;
//       }
//     }

//     console.warn('⚠️ Logo file not found in any of the expected locations');
//     return null;
//   } catch (error) {
//     console.error('Error loading local image:', error);
//     return null;
//   }
// };

// // ========== FETCH FOOTER DATA (for logo) ==========
// const fetchFooterData = async () => {
//   try {
//     const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
//     const response = await fetch(`${API_URL}/api/footer`, { cache: 'no-store' });
//     const data = await response.json();

//     if (data.success && data.data && data.data.company) {
//       return data.data.company;
//     }
//     return null;
//   } catch (error) {
//     console.error('Error fetching footer data:', error);
//     return null;
//   }
// };

// // ========== URL → BASE64 (server-side) ==========
// const urlToBase64 = async (imageUrl) => {
//   try {
//     if (!imageUrl) return null;
//     if (imageUrl.startsWith('data:image')) return imageUrl;

//     // If it's a relative path like /images/logo3.png, try to read it from public/
//     if (imageUrl.startsWith('/')) {
//       const localPath = path.join(process.cwd(), 'public', imageUrl);
//       if (fs.existsSync(localPath)) {
//         const imageBuffer = fs.readFileSync(localPath);
//         const ext = path.extname(localPath).toLowerCase();
//         const mimeType = ext === '.png' ? 'image/png' :
//                         ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' :
//                         ext === '.svg' ? 'image/svg+xml' : 'image/png';
//         return `data:${mimeType};base64,${imageBuffer.toString('base64')}`;
//       }
//     }

//     // Otherwise fetch it as URL (Cloudinary, etc.)
//     const response = await fetch(imageUrl);
//     if (!response.ok) {
//       console.warn(`Failed to fetch logo from URL: ${imageUrl}`);
//       return null;
//     }
//     const arrayBuffer = await response.arrayBuffer();
//     const buffer = Buffer.from(arrayBuffer);
//     const contentType = response.headers.get('content-type') || 'image/png';
//     return `data:${contentType};base64,${buffer.toString('base64')}`;
//   } catch (error) {
//     console.error('Error converting image URL to base64:', error);
//     return null;
//   }
// };

// // ========== LOAD LOGO (footer → local fallback) ==========
// const loadLogoBase64 = async () => {
//   // 1st: try footer API
//   try {
//     const footerCompany = await fetchFooterData();
//     if (footerCompany && footerCompany.logoUrl) {
//       const base64 = await urlToBase64(footerCompany.logoUrl);
//       if (base64) {
//         console.log('✅ Logo loaded from footer API');
//         return base64;
//       }
//     }
//   } catch (error) {
//     console.warn('Footer logo failed, trying local file:', error);
//   }

//   // 2nd: local file fallback
//   return loadLocalImageToBase64('logo.png');
// };

// // ========== FETCH CONTACT INFO (phone, email, address) ==========
// const fetchContactInfo = async () => {
//   try {
//     const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
//     const response = await fetch(`${API_URL}/api/contact`, { cache: 'no-store' });
//     const data = await response.json();

//     if (data.success && data.data && Array.isArray(data.data.quickContacts)) {
//       const findContact = (iconName) =>
//         data.data.quickContacts.find((c) => c.icon === iconName);

//       const phoneCard = findContact('FaPhone');
//       const emailCard = findContact('FaEnvelope');
//       const addressCard = findContact('FaMapMarkerAlt');

//       return {
//         phone: phoneCard?.value || '+8801XXXXXXXXX',
//         email: emailCard?.value || 'info@nishitas.com',
//         address: addressCard?.value || 'Dhaka, Bangladesh',
//       };
//     }
//     return null;
//   } catch (error) {
//     console.error('Error fetching contact info:', error);
//     return null;
//   }
// };

// // Get company initials for logo fallback
// const getCompanyInitials = (companyName) => {
//   if (!companyName) return 'NC';
//   return companyName
//     .split(' ')
//     .map(word => word[0])
//     .join('')
//     .toUpperCase()
//     .substring(0, 2);
// };

// // ========== GET STATUS LABEL ==========
// const getStatusLabel = (status) => {
//   const labels = {
//     'placed': 'Order Placed',
//     'follow_up': 'Follow Up',
//     'accepted': 'Accepted',
//     'approved': 'Approved',
//     'ready_to_ship': 'Ready to Ship',
//     'courier_assigned': 'Courier Assigned',
//     'rejected': 'Rejected',
//     'cancelled': 'Cancelled',
//     'reminder': 'Reminder',
//     'processing': 'Processing',
//     'shipped': 'Shipped',
//     'out_for_delivery': 'Out for Delivery',
//     'delivered': 'Delivered',
//     'refunded': 'Refunded',
//     'failed': 'Failed',
//     'hold': 'On Hold',
//     'partial_delivery': 'Partial Delivery',
//     'returned': 'Returned'
//   };
//   return labels[status] || status || 'N/A';
// };

// // ========== GET STATUS COLOR ==========
// const getStatusColor = (status) => {
//   const colors = {
//     'placed': '#CF1B34',
//     'follow_up': '#CF1B34',
//     'accepted': '#CF1B34',
//     'approved': '#CF1B34',
//     'ready_to_ship': '#CF1B34',
//     'courier_assigned': '#CF1B34',
//     'rejected': '#a81428',
//     'cancelled': '#a81428',
//     'reminder': '#b8860b',
//     'processing': '#CF1B34',
//     'shipped': '#CF1B34',
//     'out_for_delivery': '#b8860b',
//     'delivered': '#4c8a5b',
//     'refunded': '#6b6b6b',
//     'failed': '#a81428',
//     'hold': '#b8860b',
//     'partial_delivery': '#b8860b',
//     'returned': '#8a5c8c'
//   };
//   return colors[status] || '#CF1B34';
// };

// // ============================================================
// // ✅ GROUP ITEMS BY PRODUCT
// // ============================================================
// const groupItemsForPDF = (items) => {
//   if (!items || items.length === 0) return [];

//   const productGroups = {};

//   items.forEach((item) => {
//     let productId = item.productId;
//     if (productId && typeof productId === 'object' && productId._id) {
//       productId = productId._id.toString();
//     } else if (productId) {
//       productId = productId.toString();
//     } else {
//       productId = `item-${Math.random()}`;
//     }

//     const productName = item.productName || item.name || 'Unknown Product';
//     const image = item.image || '';
//     const unit = item.unit || 'pcs';
//     const regularPrice = item.regularPrice || 0;
//     const discountPrice = item.discountPrice || 0;

//     if (!productGroups[productId]) {
//       productGroups[productId] = {
//         productId,
//         productName,
//         image,
//         unit,
//         regularPrice,
//         discountPrice,
//         baseRows: [],
//         colorRows: [],
//         variantRows: [],
//         totalQuantity: 0,
//         hasVariants: false,
//         hasSale: discountPrice > 0 && discountPrice < regularPrice
//       };
//     }

//     const group = productGroups[productId];
//     const hasValidColor = item.selectedColor &&
//       item.selectedColor !== 'null' &&
//       item.selectedColor !== '' &&
//       item.selectedColor !== 'undefined';

//     // CASE 1: NESTED variantDetails
//     if (item.variantDetails && Array.isArray(item.variantDetails) && item.variantDetails.length > 0) {
//       group.hasVariants = true;

//       item.variantDetails.forEach((variant) => {
//         const hasSubVariants = variant.subVariants && variant.subVariants.length > 0;

//         const variantPrice = variant.variantDiscountPrice > 0
//           ? Number(variant.variantDiscountPrice)
//           : Number(variant.variantRegularPrice) || 0;
//         const variantOriginalPrice = Number(variant.variantRegularPrice) || 0;
//         const variantHasDiscount = variantPrice > 0 && variantOriginalPrice > variantPrice;

//         if (hasSubVariants) {
//           const isHeaderOnly = (variant.quantity || 0) === 0;

//           group.variantRows.push({
//             type: 'variant',
//             variantId: variant.variantId,
//             variantName: variant.variantName || 'Variant',
//             subVariantId: null,
//             subVariantName: null,
//             selectedColor: variant.selectedColor || null,
//             quantity: variant.quantity || 0,
//             price: variantPrice,
//             originalPrice: variantOriginalPrice,
//             hasDiscount: variantHasDiscount,
//             image: variant.image || '',
//             unit: unit,
//             isSubVariant: false,
//             isVariant: true,
//             isHeader: isHeaderOnly
//           });

//           if (variant.quantity > 0) group.totalQuantity += variant.quantity;

//           variant.subVariants.forEach((sub) => {
//             const subPrice = sub.subVariantDiscountPrice > 0
//               ? Number(sub.subVariantDiscountPrice)
//               : Number(sub.subVariantRegularPrice) || 0;
//             const subOriginalPrice = Number(sub.subVariantRegularPrice) || 0;
//             const subHasDiscount = subPrice > 0 && subOriginalPrice > subPrice;

//             group.variantRows.push({
//               type: 'subVariant',
//               variantId: variant.variantId,
//               variantName: variant.variantName || 'Variant',
//               subVariantId: sub.subVariantId,
//               subVariantName: sub.subVariantName || 'Sub-Variant',
//               selectedColor: sub.selectedColor || variant.selectedColor || null,
//               quantity: sub.quantity || 0,
//               price: subPrice,
//               originalPrice: subOriginalPrice,
//               hasDiscount: subHasDiscount,
//               image: sub.image || variant.image || '',
//               unit: unit,
//               isSubVariant: true,
//               isVariant: false
//             });

//             group.totalQuantity += sub.quantity || 0;
//           });
//         } else {
//           group.variantRows.push({
//             type: 'variant',
//             variantId: variant.variantId,
//             variantName: variant.variantName || 'Variant',
//             subVariantId: null,
//             subVariantName: null,
//             selectedColor: variant.selectedColor || null,
//             quantity: variant.quantity || 0,
//             price: variantPrice,
//             originalPrice: variantOriginalPrice,
//             hasDiscount: variantHasDiscount,
//             image: variant.image || '',
//             unit: unit,
//             isSubVariant: false,
//             isVariant: true
//           });

//           group.totalQuantity += variant.quantity || 0;
//         }
//       });

//       return;
//     }

//     // CASE 2: FLAT VARIANT FIELDS
//     const isSubVariant = !!(item.subVariantId && item.subVariantId !== 'null' && item.subVariantId !== '');
//     const isVariant = !!(item.variantId && item.variantId !== 'null' && item.variantId !== '');

//     if (isVariant || isSubVariant) {
//       group.hasVariants = true;

//       const variantPrice = item.variantDiscountPrice > 0
//         ? Number(item.variantDiscountPrice)
//         : Number(item.variantRegularPrice) > 0
//           ? Number(item.variantRegularPrice)
//           : Number(item.discountPrice) || Number(item.regularPrice) || 0;

//       const originalPrice = Number(item.variantRegularPrice) > 0
//         ? Number(item.variantRegularPrice)
//         : Number(item.regularPrice) || 0;

//       const hasDiscount = originalPrice > 0 && variantPrice > 0 && variantPrice < originalPrice;

//       group.variantRows.push({
//         type: isSubVariant ? 'subVariant' : 'variant',
//         variantId: item.variantId || null,
//         variantName: item.variantName || 'Variant',
//         subVariantId: item.subVariantId || null,
//         subVariantName: item.subVariantName || null,
//         selectedColor: hasValidColor ? item.selectedColor : null,
//         quantity: item.quantity || 0,
//         price: variantPrice,
//         originalPrice,
//         hasDiscount,
//         image: item.variantImage || item.image || '',
//         unit: unit,
//         isSubVariant,
//         isVariant: !isSubVariant
//       });

//       group.totalQuantity += item.quantity || 0;
//       return;
//     }

//     // CASE 3: COLOR ITEMS
//     if (item.colors && Array.isArray(item.colors) && item.colors.length > 0) {
//       const validColors = item.colors.filter(c =>
//         c && c.color && c.color !== 'null' && c.color !== '' && c.color !== 'undefined'
//       );

//       if (validColors.length > 0) {
//         validColors.forEach(c => {
//           const qty = c.quantity || 0;
//           const p = c.price || item.discountPrice || item.regularPrice || 0;

//           const existing = group.colorRows.find(gc => gc.color === c.color);
//           if (existing) {
//             existing.quantity += qty;
//           } else {
//             group.colorRows.push({ color: c.color, quantity: qty, price: p });
//           }
//           group.totalQuantity += qty;
//         });
//         return;
//       }
//     }

//     if (hasValidColor) {
//       const qty = item.quantity || 0;
//       const p = item.discountPrice || item.regularPrice || 0;

//       const existing = group.colorRows.find(gc => gc.color === item.selectedColor);
//       if (existing) {
//         existing.quantity += qty;
//       } else {
//         group.colorRows.push({
//           color: item.selectedColor,
//           quantity: qty,
//           price: p
//         });
//       }
//       group.totalQuantity += qty;
//       return;
//     }

//     // CASE 4: BASE
//     group.baseRows.push({
//       quantity: item.quantity || 0,
//       price: item.discountPrice || item.regularPrice || 0
//     });
//     group.totalQuantity += item.quantity || 0;
//   });

//   return Object.values(productGroups);
// };

// // ============================================================
// // ✅ BUILD FLAT ROW LIST
// // ============================================================
// const buildRowsForGroup = (group) => {
//   const rows = [];
//   const hasVariants = group.variantRows.length > 0;

//   if (hasVariants) {
//     let productTotal = 0;
//     let productQty = 0;

//     group.baseRows.forEach(br => {
//       productTotal += br.price * br.quantity;
//       productQty += br.quantity;
//     });
//     group.colorRows.forEach(c => {
//       productTotal += c.price * c.quantity;
//       productQty += c.quantity;
//     });
//     group.variantRows.forEach(v => {
//       productTotal += v.price * v.quantity;
//       productQty += v.quantity;
//     });

//     rows.push({
//       name: group.productName,
//       badge: 'Product',
//       indent: 0,
//       color: null,
//       quantity: productQty,
//       unit: group.unit,
//       price: productQty > 0 ? productTotal / productQty : 0,
//       originalPrice: null,
//       hasDiscount: false,
//       isHeaderOnly: false,
//       showPrice: false,
//       showTotal: false,
//       rowTotal: productTotal,
//       isProductHeader: true,
//       image: group.image
//     });

//     group.baseRows.forEach((br) => {
//       rows.push({
//         name: group.productName,
//         badge: null,
//         indent: 1,
//         color: null,
//         quantity: br.quantity,
//         unit: group.unit,
//         price: br.price,
//         originalPrice: null,
//         hasDiscount: false,
//         isHeaderOnly: false,
//         showPrice: true,
//         showTotal: true,
//         rowTotal: br.price * br.quantity,
//         image: null
//       });
//     });

//     group.colorRows.forEach((c) => {
//       rows.push({
//         name: group.productName,
//         badge: null,
//         indent: 1,
//         color: c.color,
//         quantity: c.quantity,
//         unit: group.unit,
//         price: c.price,
//         originalPrice: null,
//         hasDiscount: false,
//         isHeaderOnly: false,
//         showPrice: true,
//         showTotal: true,
//         rowTotal: c.price * c.quantity,
//         image: null
//       });
//     });

//     const variantGroups = {};
//     group.variantRows.forEach(v => {
//       const key = v.variantId || 'unknown';
//       if (!variantGroups[key]) variantGroups[key] = [];
//       variantGroups[key].push(v);
//     });

//     Object.values(variantGroups).forEach(variants => {
//       variants.sort((a, b) => {
//         if (!a.isSubVariant && b.isSubVariant) return -1;
//         if (a.isSubVariant && !b.isSubVariant) return 1;
//         return 0;
//       });

//       const hasSubVariantInGroup = variants.some(v => v.isSubVariant);

//       variants.forEach((v) => {
//         const isVariantRow = !v.isSubVariant;
//         const isHeaderOnly = isVariantRow
//           && hasSubVariantInGroup
//           && (v.quantity || 0) === 0;

//         rows.push({
//           name: isVariantRow ? v.variantName : v.subVariantName,
//           badge: null,
//           indent: isVariantRow ? 1 : 2,
//           color: v.selectedColor,
//           quantity: v.quantity,
//           unit: v.unit,
//           price: v.price,
//           originalPrice: v.originalPrice,
//           hasDiscount: v.hasDiscount,
//           isHeaderOnly,
//           showPrice: !isHeaderOnly,
//           showTotal: !isHeaderOnly,
//           rowTotal: v.price * v.quantity,
//           image: null
//         });
//       });
//     });
//   } else {
//     group.baseRows.forEach((br) => {
//       rows.push({
//         name: group.productName,
//         badge: null,
//         indent: 0,
//         color: null,
//         quantity: br.quantity,
//         unit: group.unit,
//         price: br.price,
//         originalPrice: null,
//         hasDiscount: false,
//         isHeaderOnly: false,
//         showPrice: true,
//         showTotal: true,
//         rowTotal: br.price * br.quantity,
//         image: group.image,
//         isFirstOfGroup: rows.length === 0
//       });
//     });

//     group.colorRows.forEach((c) => {
//       rows.push({
//         name: group.productName,
//         badge: null,
//         indent: 0,
//         color: c.color,
//         quantity: c.quantity,
//         unit: group.unit,
//         price: c.price,
//         originalPrice: null,
//         hasDiscount: false,
//         isHeaderOnly: false,
//         showPrice: true,
//         showTotal: true,
//         rowTotal: c.price * c.quantity,
//         image: group.image,
//         isFirstOfGroup: rows.length === 0
//       });
//     });
//   }

//   return rows;
// };

// // ============================================================
// // ✅ MAIN GENERATOR
// // ============================================================
// const generateInvoicePDF = async (order) => {
//   try {
//     const doc = new jsPDF({
//       orientation: 'portrait',
//       unit: 'mm',
//       format: 'a4'
//     });

//     const pageWidth = doc.internal.pageSize.getWidth();
//     const pageHeight = doc.internal.pageSize.getHeight();
//     const margin = 15;
//     const contentWidth = pageWidth - (2 * margin);
//     let yPos = margin;

//     // ========== LOAD LOGO (footer → local fallback) ==========
//     let companyLogoBase64 = null;
//     try {
//       companyLogoBase64 = await loadLogoBase64();
//       if (companyLogoBase64) {
//         console.log('✅ Logo loaded successfully');
//       } else {
//         console.warn('⚠️ No logo found, using initials fallback');
//       }
//     } catch (error) {
//       console.error('Failed to load logo:', error);
//     }

//     // ========== FETCH CONTACT INFO ==========
//     let contactInfo = {
//       phone: '+8801XXXXXXXXX',
//       email: 'info@nishitas.com',
//       address: 'Dhaka, Bangladesh'
//     };

//     try {
//       const fetched = await fetchContactInfo();
//       if (fetched) {
//         contactInfo = fetched;
//         console.log('✅ Contact info loaded:', contactInfo);
//       }
//     } catch (error) {
//       console.warn('Failed to load contact info, using defaults:', error);
//     }

//     // ==================== HEADER ====================
//     doc.setFillColor(207, 27, 52); // #CF1B34
//     doc.rect(0, 0, pageWidth, 32, 'F');

//     doc.setFillColor(COLORS.white);
//     doc.roundedRect(margin, yPos, contentWidth, 26, 2, 2, 'F');

//     const logoSize = 18;
//     const logoX = margin + 5;
//     const logoY = yPos + 4;

//     if (companyLogoBase64) {
//       try {
//         doc.addImage(companyLogoBase64, 'PNG', logoX, logoY, logoSize, logoSize);
//       } catch (error) {
//         console.error('Error adding logo:', error.message);
//         const initials = getCompanyInitials("Nishita's Creation");
//         doc.setFillColor(207, 27, 52);
//         doc.roundedRect(logoX, logoY, logoSize, logoSize, 2, 2, 'F');
//         doc.setFontSize(9);
//         doc.setFont('helvetica', 'bold');
//         doc.setTextColor(COLORS.white);
//         doc.text(initials, logoX + logoSize / 2, logoY + logoSize / 2 + 1, { align: 'center' });
//       }
//     } else {
//       const initials = getCompanyInitials("Nishita's Creation");
//       doc.setFillColor(207, 27, 52);
//       doc.roundedRect(logoX, logoY, logoSize, logoSize, 2, 2, 'F');
//       doc.setFontSize(9);
//       doc.setFont('helvetica', 'bold');
//       doc.setTextColor(COLORS.white);
//       doc.text(initials, logoX + logoSize / 2, logoY + logoSize / 2 + 1, { align: 'center' });
//     }

//     const companyX = logoX + logoSize + 8;

//     doc.setFontSize(12);
//     doc.setFont('helvetica', 'bold');
//     doc.setTextColor(26, 26, 26);
//     doc.text("Nishita's", companyX, logoY + 4);

//     const brandWidth = doc.getTextWidth("Nishita's");
//     doc.setTextColor(207, 27, 52);
//     doc.text(' Creation', companyX + brandWidth, logoY + 4);

//     doc.setFontSize(7);
//     doc.setFont('helvetica', 'normal');
//     doc.setTextColor(COLORS.textLight);

//     doc.setFont('helvetica', 'bold');
//     doc.text('Contact: ', companyX, logoY + 9);
//     const contactLabelWidth = doc.getTextWidth('Contact: ');
//     doc.setFont('helvetica', 'normal');
//     doc.text(contactInfo.phone, companyX + contactLabelWidth, logoY + 9);

//     doc.setFontSize(6.5);
//     doc.text(contactInfo.email, companyX, logoY + 13);

//     doc.setFontSize(6);
//     const companyAddressLines = doc.splitTextToSize(contactInfo.address, 70);
//     doc.text(companyAddressLines, companyX, logoY + 17);

//     const rightAlignX = pageWidth - margin - 5;

//     doc.setFontSize(8);
//     doc.setFont('helvetica', 'bold');
//     doc.setTextColor(COLORS.primary);
//     const invoiceNoText = `INVOICE NO: `;
//     const orderNumber = order.orderNumber || order._id.slice(-8).toUpperCase();
//     doc.text(invoiceNoText, rightAlignX - doc.getTextWidth(invoiceNoText + orderNumber), yPos + 8);
//     doc.setTextColor(COLORS.text);
//     doc.text(orderNumber, rightAlignX, yPos + 8, { align: 'right' });

//     doc.setFontSize(6.5);
//     doc.setFont('helvetica', 'normal');
//     doc.setTextColor(COLORS.textLight);

//     const orderDate = formatDate(order.createdAt);
//     const statusLabel = getStatusLabel(order.orderStatus);
//     const statusColor = getStatusColor(order.orderStatus);
//     const paymentMethod = order.paymentMethod?.toUpperCase() || 'COD';

//     doc.text(`Date: ${orderDate}`, rightAlignX, yPos + 11.5, { align: 'right' });

//     doc.setTextColor(statusColor);
//     doc.text(`Status: ${statusLabel.toUpperCase()}`, rightAlignX, yPos + 15.5, { align: 'right' });
//     doc.setTextColor(COLORS.textLight);

//     doc.text(`Payment: ${paymentMethod}`, rightAlignX, yPos + 19.5, { align: 'right' });

//     // ==================== CUSTOMER & DELIVERY INFO ====================
//     yPos += 34;

//     const customerColWidth = (contentWidth / 2) - 3;
//     const addressColWidth = (contentWidth / 2) - 3;
//     const colHeight = 40;

//     doc.setFillColor(242, 241, 230);
//     doc.roundedRect(margin, yPos, customerColWidth, colHeight, 2, 2, 'F');

//     doc.setFontSize(8);
//     doc.setFont('helvetica', 'bold');
//     doc.setTextColor(COLORS.primary);
//     doc.text('CUSTOMER INFO', margin + 5, yPos + 5);

//     let leftY = yPos + 10;
//     doc.setFontSize(6.5);
//     doc.setFont('helvetica', 'normal');
//     doc.setTextColor(COLORS.text);

//     doc.setFont('helvetica', 'bold');
//     doc.text('Name:', margin + 5, leftY);
//     doc.setFont('helvetica', 'normal');
//     doc.text(order.customerInfo.fullName || 'N/A', margin + 30, leftY);
//     leftY += 4.5;

//     if (order.customerInfo.email) {
//       doc.setFont('helvetica', 'bold');
//       doc.text('Email:', margin + 5, leftY);
//       doc.setFont('helvetica', 'normal');
//       doc.text(order.customerInfo.email, margin + 30, leftY);
//       leftY += 4.5;
//     }

//     doc.setFont('helvetica', 'bold');
//     doc.text('Phone:', margin + 5, leftY);
//     doc.setFont('helvetica', 'normal');
//     doc.text(order.customerInfo.phone || 'N/A', margin + 30, leftY);
//     leftY += 4.5;

//     doc.setFont('helvetica', 'bold');
//     doc.text('Address:', margin + 5, leftY);
//     doc.setFont('helvetica', 'normal');
//     const addressLines = doc.splitTextToSize(order.customerInfo.address || 'N/A', customerColWidth - 35);
//     for (let i = 0; i < addressLines.length; i++) {
//       const xPos = i === 0 ? margin + 30 : margin + 10;
//       doc.text(addressLines[i], xPos, leftY + (i * 4));
//     }

//     const addressColX = margin + customerColWidth + 6;
//     doc.setFillColor(242, 241, 230);
//     doc.roundedRect(addressColX, yPos, addressColWidth, colHeight, 2, 2, 'F');

//     doc.setFontSize(8);
//     doc.setFont('helvetica', 'bold');
//     doc.setTextColor(COLORS.primary);
//     doc.text('DELIVERY ADDRESS', addressColX + 5, yPos + 5);

//     let rightY = yPos + 10;
//     doc.setFontSize(6.5);
//     doc.setFont('helvetica', 'normal');
//     doc.setTextColor(COLORS.text);

//     if (order.customerInfo.area) {
//       doc.setFont('helvetica', 'bold');
//       doc.text('Area/Union:', addressColX + 5, rightY);
//       doc.setFont('helvetica', 'normal');
//       doc.text(order.customerInfo.area, addressColX + 40, rightY);
//       rightY += 4.5;
//     }

//     if (order.customerInfo.zone) {
//       doc.setFont('helvetica', 'bold');
//       doc.text('Upazila/Thana:', addressColX + 5, rightY);
//       doc.setFont('helvetica', 'normal');
//       doc.text(order.customerInfo.zone, addressColX + 40, rightY);
//       rightY += 4.5;
//     }

//     if (order.customerInfo.city) {
//       doc.setFont('helvetica', 'bold');
//       doc.text('District/City:', addressColX + 5, rightY);
//       doc.setFont('helvetica', 'normal');
//       doc.text(order.customerInfo.city, addressColX + 40, rightY);
//       rightY += 4.5;
//     }

//     if (order.customerInfo.division) {
//       doc.setFont('helvetica', 'bold');
//       doc.text('Division:', addressColX + 5, rightY);
//       doc.setFont('helvetica', 'normal');
//       doc.text(order.customerInfo.division, addressColX + 40, rightY);
//       rightY += 4.5;
//     }

//     yPos += colHeight + 10;

//     // ==================== ITEMS TABLE ====================
//     doc.setFontSize(9);
//     doc.setFont('helvetica', 'bold');
//     doc.setTextColor(COLORS.text);
//     doc.text('ORDER ITEMS', margin, yPos);
//     yPos += 5;

//     const colPositions = {
//       item: margin + 3,
//       product: margin + 10,
//       unit: margin + contentWidth - 70,
//       qty: margin + contentWidth - 55,
//       price: margin + contentWidth - 35,
//       total: margin + contentWidth - 8
//     };

//     const drawTableHeader = () => {
//       doc.setFillColor(207, 27, 52);
//       doc.rect(margin, yPos, contentWidth, 7, 'F');

//       doc.setFontSize(7);
//       doc.setFont('helvetica', 'bold');
//       doc.setTextColor(COLORS.white);

//       doc.text('#', colPositions.item, yPos + 4.5);
//       doc.text('Product', colPositions.product, yPos + 4.5);
//       doc.text('Unit', colPositions.unit, yPos + 4.5);
//       doc.text('Qty', colPositions.qty, yPos + 4.5, { align: 'right' });
//       doc.text('Price', colPositions.price, yPos + 4.5, { align: 'right' });
//       doc.text('Total', colPositions.total, yPos + 4.5, { align: 'right' });

//       yPos += 10;
//     };

//     drawTableHeader();

//     let rowCount = 0;
//     let productIndex = 0;

//     const groupedItems = groupItemsForPDF(order.items || []);

//     groupedItems.forEach((group) => {
//       productIndex++;
//       const groupRows = buildRowsForGroup(group);
//       const rowHeight = 7;

//       groupRows.forEach((row) => {
//         if (yPos + rowHeight > pageHeight - 55) {
//           doc.addPage();
//           yPos = margin + 10;
//           rowCount = 0;
//           drawTableHeader();
//         }

//         const indent = row.indent || 0;
//         const isProductHeader = row.isProductHeader === true;
//         const isHeaderOnly = row.isHeaderOnly === true;
//         const hidePrice = row.showPrice === false || isHeaderOnly;
//         const hideTotal = row.showTotal === false || isHeaderOnly;

//         if (rowCount % 2 === 0) {
//           doc.setFillColor(242, 241, 230);
//           doc.rect(margin, yPos - 2, contentWidth, rowHeight, 'F');
//         }

//         if (indent === 2) {
//           doc.setFillColor(248, 235, 237);
//           doc.rect(margin, yPos - 2, contentWidth, rowHeight, 'F');
//         } else if (indent === 1) {
//           doc.setFillColor(252, 244, 245);
//           doc.rect(margin, yPos - 2, contentWidth, rowHeight, 'F');
//         }

//         const textY = yPos + 4;

//         doc.setFontSize(6.5);
//         doc.setFont('helvetica', 'normal');
//         doc.setTextColor(COLORS.text);
//         if (indent === 0 || isProductHeader) {
//           doc.text(productIndex.toString(), colPositions.item, textY);
//         }

//         let nameX = colPositions.product;
//         if (indent === 1) nameX += 4;
//         if (indent === 2) nameX += 8;

//         if (indent > 0) {
//           doc.setTextColor(COLORS.textMuted);
//           doc.setFontSize(6);
//           doc.text(indent === 2 ? '>>' : '>', nameX - 3, textY);
//           doc.setTextColor(COLORS.text);
//           doc.setFontSize(6.5);
//         }

//         const nameFont = isProductHeader ? 'bold' : 'normal';
//         doc.setFont('helvetica', nameFont);
//         doc.setTextColor(
//           isProductHeader ? COLORS.text :
//           indent === 1 ? '#a81428' :
//           indent === 2 ? '#6b6b6b' :
//           COLORS.text
//         );

//         const maxNameWidth = indent === 0 ? 90 : indent === 1 ? 85 : 80;
//         let displayName = row.name || '';
//         while (doc.getTextWidth(displayName) > maxNameWidth && displayName.length > 3) {
//           displayName = displayName.substring(0, displayName.length - 1);
//         }
//         if (displayName !== (row.name || '')) {
//           displayName = displayName.substring(0, displayName.length - 3) + '...';
//         }
//         doc.text(displayName, nameX, textY);

//         if (!isHeaderOnly) {
//           doc.setFont('helvetica', 'normal');
//           doc.setTextColor(COLORS.textLight);
//           doc.text(row.unit || 'pcs', colPositions.unit, textY);
//           doc.setTextColor(COLORS.text);
//         }

//         if (isHeaderOnly) {
//           doc.setTextColor(COLORS.textMuted);
//           doc.text('-', colPositions.qty, textY, { align: 'right' });
//           doc.setTextColor(COLORS.text);
//         } else {
//           doc.setFont('helvetica', 'normal');
//           doc.setTextColor(COLORS.text);
//           doc.text((row.quantity || 0).toString(), colPositions.qty, textY, { align: 'right' });
//         }

//         if (hidePrice) {
//           doc.setTextColor(COLORS.textMuted);
//           doc.text('-', colPositions.price, textY, { align: 'right' });
//           doc.setTextColor(COLORS.text);
//         } else {
//           doc.setFont('helvetica', 'normal');
//           doc.setTextColor(COLORS.text);
//           doc.text(formatPrice(row.price), colPositions.price, textY, { align: 'right' });
//         }

//         if (hideTotal) {
//           doc.setTextColor(COLORS.textMuted);
//           doc.text('-', colPositions.total, textY, { align: 'right' });
//           doc.setTextColor(COLORS.text);
//         } else {
//           doc.setFont('helvetica', 'bold');
//           doc.setTextColor(COLORS.primary);
//           doc.text(formatPrice(row.rowTotal), colPositions.total, textY, { align: 'right' });
//           doc.setTextColor(COLORS.text);
//         }

//         yPos += rowHeight;
//         rowCount++;
//       });
//     });

//     yPos += 5;

//     // ==================== SUMMARY SECTION ====================
//     const summaryWidth = 85;
//     const summaryX = pageWidth - margin - summaryWidth;

//     if (yPos + 55 > pageHeight - 20) {
//       doc.addPage();
//       yPos = margin + 10;
//     }

//     doc.setFillColor(242, 241, 230);
//     doc.setDrawColor(207, 27, 52);
//     doc.setLineWidth(0.3);
//     doc.roundedRect(summaryX, yPos, summaryWidth, 50, 2, 2, 'FD');

//     doc.setFontSize(8);
//     doc.setFont('helvetica', 'bold');
//     doc.setTextColor(COLORS.primary);
//     doc.text('SUMMARY', summaryX + 3, yPos + 5);

//     let summaryY = yPos + 9;
//     doc.setFontSize(6.5);
//     doc.setFont('helvetica', 'normal');
//     doc.setTextColor(COLORS.text);

//     const subtotal = order.subtotal || 0;
//     const shippingCost = order.shippingCost || 0;
//     const discount = order.discount || 0;
//     const total = order.total || 0;

//     doc.text('Subtotal:', summaryX + 3, summaryY);
//     doc.text(formatPrice(subtotal), summaryX + summaryWidth - 3, summaryY, { align: 'right' });
//     summaryY += 4.5;

//     doc.text('Shipping:', summaryX + 3, summaryY);
//     doc.text(formatPrice(shippingCost), summaryX + summaryWidth - 3, summaryY, { align: 'right' });
//     summaryY += 4.5;

//     if (discount > 0) {
//       doc.setTextColor(COLORS.paid);
//       doc.text('Discount:', summaryX + 3, summaryY);
//       doc.text(`-${formatPrice(discount)}`, summaryX + summaryWidth - 3, summaryY, { align: 'right' });
//       doc.setTextColor(COLORS.text);
//       summaryY += 4.5;
//     }

//     doc.setDrawColor(COLORS.primary);
//     doc.setLineWidth(0.3);
//     doc.line(summaryX + 3, summaryY - 1, summaryX + summaryWidth - 3, summaryY - 1);

//     summaryY += 2;

//     doc.setFontSize(9);
//     doc.setFont('helvetica', 'bold');
//     doc.setTextColor(COLORS.primary);
//     doc.text('TOTAL:', summaryX + 3, summaryY);
//     doc.text(formatPrice(total), summaryX + summaryWidth - 3, summaryY, { align: 'right' });

//     summaryY += 5;
//     doc.setFontSize(5.5);
//     doc.setFont('helvetica', 'normal');

//     const paymentStatus = order.paymentStatus?.toUpperCase() || 'PENDING';
//     const paymentStatusColor = paymentStatus === 'PAID' ? COLORS.paid :
//                               paymentStatus === 'PENDING' ? COLORS.unpaid :
//                               COLORS.textLight;
//     doc.setTextColor(paymentStatusColor);
//     doc.text(`Payment Status: ${paymentStatus}`, summaryX + 3, summaryY);

//     yPos += 55;

//     // ==================== ORDER NOTES ====================
//     if (order.customerInfo?.note) {
//       if (yPos > pageHeight - 35) {
//         doc.addPage();
//         yPos = margin + 10;
//       }

//       doc.setDrawColor(COLORS.primary);
//       doc.setLineWidth(0.3);
//       doc.line(margin, yPos, pageWidth - margin, yPos);
//       yPos += 5;

//       doc.setFontSize(7);
//       doc.setFont('helvetica', 'bold');
//       doc.setTextColor(COLORS.primary);
//       doc.text('ORDER NOTES:', margin, yPos);

//       doc.setFontSize(6);
//       doc.setFont('helvetica', 'normal');
//       doc.setTextColor(COLORS.textLight);

//       const noteLines = doc.splitTextToSize(order.customerInfo.note, contentWidth);
//       doc.text(noteLines, margin, yPos + 4);
//       yPos += (noteLines.length * 4) + 10;
//     }

//     // ==================== FOOTER ====================
//     const footerY = pageHeight - 8;

//     doc.setDrawColor(COLORS.primary);
//     doc.setLineWidth(0.3);
//     doc.line(margin, footerY - 4, pageWidth - margin, footerY - 4);

//     doc.setFontSize(5.5);
//     doc.setFont('helvetica', 'normal');
//     doc.setTextColor(COLORS.textMuted);

//     doc.text("Thank you for shopping with Nishita's Creation!", pageWidth / 2, footerY, { align: 'center' });
//     doc.text(`For any queries, contact us at ${contactInfo.email}`, pageWidth / 2, footerY + 4, { align: 'center' });

//     // ==================== RETURN BUFFER ====================
//     const pdfBuffer = doc.output('arraybuffer');

//     return {
//       success: true,
//       fileName: `Invoice_${orderNumber}.pdf`,
//       buffer: Buffer.from(pdfBuffer)
//     };

//   } catch (error) {
//     console.error('PDF Generation Error:', error);
//     throw error;
//   }
// };

// module.exports = { generateInvoicePDF };



// utils/pdfGenerator.js - Anime Kido branding
// CommonJS (server-side) version
const { jsPDF } = require('jspdf');
require('jspdf-autotable');
const fs = require('fs');
const path = require('path');

// Helper function to format currency (BDT)
const formatPrice = (price) => {
  return new Intl.NumberFormat('en-BD', {
    style: 'currency',
    currency: 'BDT',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(price || 0);
};

// Helper function to format date
const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-BD', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// ========== ANIME KIDO COLORS — TEAL / BLUE / SUNNY THEME ==========
const COLORS = {
  brand: '#2E696E',        // Primary teal (header)
  brandDark: '#25565b',    // Deep teal
  brandLight: '#D4EDEE',   // Soft teal
  blue: '#3279B7',         // Accent blue
  blueDark: '#245B8A',     // Deep blue
  blueLight: '#E6F4FA',    // Sky light
  sunnyGlow: '#FFF1BA',    // Sunny accent
  peachGlow: '#FFEEE1',    // Peach accent
  mintGlow: '#D0FAE7',     // Mint accent
  skyDeep: '#D4EFF7',      // Sky deep
  skyForm: '#EFF8FC',      // Form surface
  white: '#FFFFFF',
  lightGray: '#F8FBFB',    // Page-soft background
  border: '#e5e7eb',       // Hairline
  text: '#1f2937',         // Ink
  textLight: '#6b7280',    // Muted gray
  textMuted: '#9ca3af',    // Soft gray
  paid: '#406657',         // Success green
  unpaid: '#BA1A1A',       // Danger red
  partial: '#b8860b'       // Amber
};

// ========== GET COLOR HEX ==========
const getColorHex = (color) => {
  if (!color) return '#CCCCCC';
  if (color.startsWith('#')) return color;

  const colorMap = {
    'red': '#FF0000', 'blue': '#0000FF', 'green': '#00FF00', 'yellow': '#FFFF00',
    'black': '#000000', 'white': '#FFFFFF', 'gray': '#808080', 'grey': '#808080',
    'orange': '#FFA500', 'purple': '#800080', 'pink': '#FFC0CB', 'brown': '#A52A2A',
    'cyan': '#00FFFF', 'magenta': '#FF00FF', 'lime': '#00FF00', 'maroon': '#800000',
    'navy': '#000080', 'olive': '#808000', 'teal': '#008080', 'silver': '#C0C0C0',
    'gold': '#FFD700', 'coral': '#FF7F50', 'crimson': '#DC143C', 'indigo': '#4B0082',
    'lavender': '#E6E6FA', 'salmon': '#FA8072', 'tan': '#D2B48C', 'violet': '#EE82EE',
    'turquoise': '#40E0D0', 'beige': '#F5F5DC', 'chocolate': '#D2691E', 'fuchsia': '#FF00FF',
    'ivory': '#FFFFF0', 'khaki': '#F0E68C', 'moccasin': '#FFE4B5', 'orchid': '#DA70D6',
    'peach': '#FFDAB9', 'plum': '#DDA0DD', 'rose': '#FF007F', 'ruby': '#E0115F',
    'sapphire': '#0F52BA', 'scarlet': '#FF2400', 'sky blue': '#87CEEB', 'skyblue': '#87CEEB',
    'spring green': '#00FF7F', 'springgreen': '#00FF7F', 'steel blue': '#4682B4',
    'steelblue': '#4682B4', 'tomato': '#FF6347', 'wheat': '#F5DEB3',
    'midnight blue': '#191970', 'midnightblue': '#191970', 'dark blue': '#00008B',
    'darkblue': '#00008B', 'dark green': '#006400', 'darkgreen': '#006400',
    'dark red': '#8B0000', 'darkred': '#8B0000', 'dark gray': '#A9A9A9',
    'darkgray': '#A9A9A9', 'light blue': '#ADD8E6', 'lightblue': '#ADD8E6',
    'light green': '#90EE90', 'lightgreen': '#90EE90', 'light gray': '#D3D3D3',
    'lightgray': '#D3D3D3', 'light pink': '#FFB6C1', 'lightpink': '#FFB6C1',
    'dark pink': '#FF1493', 'darkpink': '#FF1493',
  };

  const lowerColor = color.toLowerCase().trim();
  if (colorMap[lowerColor]) return colorMap[lowerColor];

  for (const [key, value] of Object.entries(colorMap)) {
    if (lowerColor.includes(key) || key.includes(lowerColor)) return value;
  }

  return '#CCCCCC';
};

// ========== LOAD LOCAL IMAGE FROM DISK ==========
const loadLocalImageToBase64 = (imagePath) => {
  try {
    const possiblePaths = [
      path.join(process.cwd(), 'public', 'logo.png'),
      path.join(process.cwd(), 'logo.png'),
      path.join(__dirname, '../../public/logo.png'),
      path.join(__dirname, '../public/logo.png')
    ];

    for (const fullPath of possiblePaths) {
      if (fs.existsSync(fullPath)) {
        console.log('📁 Logo found at:', fullPath);
        const imageBuffer = fs.readFileSync(fullPath);
        const base64 = imageBuffer.toString('base64');
        const ext = path.extname(fullPath).toLowerCase();
        const mimeType = ext === '.png' ? 'image/png' :
                        ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' :
                        ext === '.svg' ? 'image/svg+xml' : 'image/png';
        return `data:${mimeType};base64,${base64}`;
      }
    }

    console.warn('⚠️ Logo file not found in any of the expected locations');
    return null;
  } catch (error) {
    console.error('Error loading local image:', error);
    return null;
  }
};

// ========== FETCH FOOTER DATA (for logo) ==========
const fetchFooterData = async () => {
  try {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    const response = await fetch(`${API_URL}/api/footer`, { cache: 'no-store' });
    const data = await response.json();

    if (data.success && data.data && data.data.company) {
      return data.data.company;
    }
    return null;
  } catch (error) {
    console.error('Error fetching footer data:', error);
    return null;
  }
};

// ========== URL → BASE64 (server-side) ==========
const urlToBase64 = async (imageUrl) => {
  try {
    if (!imageUrl) return null;
    if (imageUrl.startsWith('data:image')) return imageUrl;

    // If it's a relative path like /images/logo3.png, try to read it from public/
    if (imageUrl.startsWith('/')) {
      const localPath = path.join(process.cwd(), 'public', imageUrl);
      if (fs.existsSync(localPath)) {
        const imageBuffer = fs.readFileSync(localPath);
        const ext = path.extname(localPath).toLowerCase();
        const mimeType = ext === '.png' ? 'image/png' :
                        ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' :
                        ext === '.svg' ? 'image/svg+xml' : 'image/png';
        return `data:${mimeType};base64,${imageBuffer.toString('base64')}`;
      }
    }

    // Otherwise fetch it as URL (Cloudinary, etc.)
    const response = await fetch(imageUrl);
    if (!response.ok) {
      console.warn(`Failed to fetch logo from URL: ${imageUrl}`);
      return null;
    }
    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const contentType = response.headers.get('content-type') || 'image/png';
    return `data:${contentType};base64,${buffer.toString('base64')}`;
  } catch (error) {
    console.error('Error converting image URL to base64:', error);
    return null;
  }
};

// ========== LOAD LOGO (footer → local fallback) ==========
const loadLogoBase64 = async () => {
  // 1st: try footer API
  try {
    const footerCompany = await fetchFooterData();
    if (footerCompany && footerCompany.logoUrl) {
      const base64 = await urlToBase64(footerCompany.logoUrl);
      if (base64) {
        console.log('✅ Logo loaded from footer API');
        return base64;
      }
    }
  } catch (error) {
    console.warn('Footer logo failed, trying local file:', error);
  }

  // 2nd: local file fallback
  return loadLocalImageToBase64('logo.png');
};

// ========== FETCH CONTACT INFO (phone, email, address) ==========
const fetchContactInfo = async () => {
  try {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    const response = await fetch(`${API_URL}/api/contact`, { cache: 'no-store' });
    const data = await response.json();

    if (data.success && data.data && Array.isArray(data.data.quickContacts)) {
      const findContact = (iconName) =>
        data.data.quickContacts.find((c) => c.icon === iconName);

      const phoneCard = findContact('FaPhone');
      const emailCard = findContact('FaEnvelope');
      const addressCard = findContact('FaMapMarkerAlt');

      return {
        phone: phoneCard?.value || '01747-708644',
        email: emailCard?.value || 'support@animekido.com',
        address: addressCard?.value || 'Rayerbag, Kodomtoli, Jatrabari, Dhaka, Bangladesh',
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching contact info:', error);
    return null;
  }
};

// Get company initials for logo fallback
const getCompanyInitials = (companyName) => {
  if (!companyName) return 'AK';
  return companyName
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
};

// ========== GET STATUS LABEL ==========
const getStatusLabel = (status) => {
  const labels = {
    'placed': 'Order Placed',
    'follow_up': 'Follow Up',
    'accepted': 'Accepted',
    'approved': 'Approved',
    'ready_to_ship': 'Ready to Ship',
    'courier_assigned': 'Courier Assigned',
    'rejected': 'Rejected',
    'cancelled': 'Cancelled',
    'reminder': 'Reminder',
    'processing': 'Processing',
    'shipped': 'Shipped',
    'out_for_delivery': 'Out for Delivery',
    'delivered': 'Delivered',
    'refunded': 'Refunded',
    'failed': 'Failed',
    'hold': 'On Hold',
    'partial_delivery': 'Partial Delivery',
    'returned': 'Returned'
  };
  return labels[status] || status || 'N/A';
};

// ========== GET STATUS COLOR ==========
const getStatusColor = (status) => {
  const colors = {
    'placed': '#2E696E',
    'follow_up': '#2E696E',
    'accepted': '#2E696E',
    'approved': '#2E696E',
    'ready_to_ship': '#2E696E',
    'courier_assigned': '#2E696E',
    'rejected': '#BA1A1A',
    'cancelled': '#BA1A1A',
    'reminder': '#b8860b',
    'processing': '#2E696E',
    'shipped': '#3279B7',
    'out_for_delivery': '#b8860b',
    'delivered': '#406657',
    'refunded': '#6b7280',
    'failed': '#BA1A1A',
    'hold': '#b8860b',
    'partial_delivery': '#b8860b',
    'returned': '#8a5c8c'
  };
  return colors[status] || '#2E696E';
};

// ============================================================
// GROUP ITEMS BY PRODUCT
// ============================================================
const groupItemsForPDF = (items) => {
  if (!items || items.length === 0) return [];

  const productGroups = {};

  items.forEach((item) => {
    let productId = item.productId;
    if (productId && typeof productId === 'object' && productId._id) {
      productId = productId._id.toString();
    } else if (productId) {
      productId = productId.toString();
    } else {
      productId = `item-${Math.random()}`;
    }

    const productName = item.productName || item.name || 'Unknown Product';
    const image = item.image || '';
    const unit = item.unit || 'pcs';
    const regularPrice = item.regularPrice || 0;
    const discountPrice = item.discountPrice || 0;

    if (!productGroups[productId]) {
      productGroups[productId] = {
        productId,
        productName,
        image,
        unit,
        regularPrice,
        discountPrice,
        baseRows: [],
        colorRows: [],
        variantRows: [],
        totalQuantity: 0,
        hasVariants: false,
        hasSale: discountPrice > 0 && discountPrice < regularPrice
      };
    }

    const group = productGroups[productId];
    const hasValidColor = item.selectedColor &&
      item.selectedColor !== 'null' &&
      item.selectedColor !== '' &&
      item.selectedColor !== 'undefined';

    // CASE 1: NESTED variantDetails
    if (item.variantDetails && Array.isArray(item.variantDetails) && item.variantDetails.length > 0) {
      group.hasVariants = true;

      item.variantDetails.forEach((variant) => {
        const hasSubVariants = variant.subVariants && variant.subVariants.length > 0;

        const variantPrice = variant.variantDiscountPrice > 0
          ? Number(variant.variantDiscountPrice)
          : Number(variant.variantRegularPrice) || 0;
        const variantOriginalPrice = Number(variant.variantRegularPrice) || 0;
        const variantHasDiscount = variantPrice > 0 && variantOriginalPrice > variantPrice;

        if (hasSubVariants) {
          const isHeaderOnly = (variant.quantity || 0) === 0;

          group.variantRows.push({
            type: 'variant',
            variantId: variant.variantId,
            variantName: variant.variantName || 'Variant',
            subVariantId: null,
            subVariantName: null,
            selectedColor: variant.selectedColor || null,
            quantity: variant.quantity || 0,
            price: variantPrice,
            originalPrice: variantOriginalPrice,
            hasDiscount: variantHasDiscount,
            image: variant.image || '',
            unit: unit,
            isSubVariant: false,
            isVariant: true,
            isHeader: isHeaderOnly
          });

          if (variant.quantity > 0) group.totalQuantity += variant.quantity;

          variant.subVariants.forEach((sub) => {
            const subPrice = sub.subVariantDiscountPrice > 0
              ? Number(sub.subVariantDiscountPrice)
              : Number(sub.subVariantRegularPrice) || 0;
            const subOriginalPrice = Number(sub.subVariantRegularPrice) || 0;
            const subHasDiscount = subPrice > 0 && subOriginalPrice > subPrice;

            group.variantRows.push({
              type: 'subVariant',
              variantId: variant.variantId,
              variantName: variant.variantName || 'Variant',
              subVariantId: sub.subVariantId,
              subVariantName: sub.subVariantName || 'Sub-Variant',
              selectedColor: sub.selectedColor || variant.selectedColor || null,
              quantity: sub.quantity || 0,
              price: subPrice,
              originalPrice: subOriginalPrice,
              hasDiscount: subHasDiscount,
              image: sub.image || variant.image || '',
              unit: unit,
              isSubVariant: true,
              isVariant: false
            });

            group.totalQuantity += sub.quantity || 0;
          });
        } else {
          group.variantRows.push({
            type: 'variant',
            variantId: variant.variantId,
            variantName: variant.variantName || 'Variant',
            subVariantId: null,
            subVariantName: null,
            selectedColor: variant.selectedColor || null,
            quantity: variant.quantity || 0,
            price: variantPrice,
            originalPrice: variantOriginalPrice,
            hasDiscount: variantHasDiscount,
            image: variant.image || '',
            unit: unit,
            isSubVariant: false,
            isVariant: true
          });

          group.totalQuantity += variant.quantity || 0;
        }
      });

      return;
    }

    // CASE 2: FLAT VARIANT FIELDS
    const isSubVariant = !!(item.subVariantId && item.subVariantId !== 'null' && item.subVariantId !== '');
    const isVariant = !!(item.variantId && item.variantId !== 'null' && item.variantId !== '');

    if (isVariant || isSubVariant) {
      group.hasVariants = true;

      const variantPrice = item.variantDiscountPrice > 0
        ? Number(item.variantDiscountPrice)
        : Number(item.variantRegularPrice) > 0
          ? Number(item.variantRegularPrice)
          : Number(item.discountPrice) || Number(item.regularPrice) || 0;

      const originalPrice = Number(item.variantRegularPrice) > 0
        ? Number(item.variantRegularPrice)
        : Number(item.regularPrice) || 0;

      const hasDiscount = originalPrice > 0 && variantPrice > 0 && variantPrice < originalPrice;

      group.variantRows.push({
        type: isSubVariant ? 'subVariant' : 'variant',
        variantId: item.variantId || null,
        variantName: item.variantName || 'Variant',
        subVariantId: item.subVariantId || null,
        subVariantName: item.subVariantName || null,
        selectedColor: hasValidColor ? item.selectedColor : null,
        quantity: item.quantity || 0,
        price: variantPrice,
        originalPrice,
        hasDiscount,
        image: item.variantImage || item.image || '',
        unit: unit,
        isSubVariant,
        isVariant: !isSubVariant
      });

      group.totalQuantity += item.quantity || 0;
      return;
    }

    // CASE 3: COLOR ITEMS
    if (item.colors && Array.isArray(item.colors) && item.colors.length > 0) {
      const validColors = item.colors.filter(c =>
        c && c.color && c.color !== 'null' && c.color !== '' && c.color !== 'undefined'
      );

      if (validColors.length > 0) {
        validColors.forEach(c => {
          const qty = c.quantity || 0;
          const p = c.price || item.discountPrice || item.regularPrice || 0;

          const existing = group.colorRows.find(gc => gc.color === c.color);
          if (existing) {
            existing.quantity += qty;
          } else {
            group.colorRows.push({ color: c.color, quantity: qty, price: p });
          }
          group.totalQuantity += qty;
        });
        return;
      }
    }

    if (hasValidColor) {
      const qty = item.quantity || 0;
      const p = item.discountPrice || item.regularPrice || 0;

      const existing = group.colorRows.find(gc => gc.color === item.selectedColor);
      if (existing) {
        existing.quantity += qty;
      } else {
        group.colorRows.push({
          color: item.selectedColor,
          quantity: qty,
          price: p
        });
      }
      group.totalQuantity += qty;
      return;
    }

    // CASE 4: BASE
    group.baseRows.push({
      quantity: item.quantity || 0,
      price: item.discountPrice || item.regularPrice || 0
    });
    group.totalQuantity += item.quantity || 0;
  });

  return Object.values(productGroups);
};

// ============================================================
// BUILD FLAT ROW LIST
// ============================================================
const buildRowsForGroup = (group) => {
  const rows = [];
  const hasVariants = group.variantRows.length > 0;

  if (hasVariants) {
    let productTotal = 0;
    let productQty = 0;

    group.baseRows.forEach(br => {
      productTotal += br.price * br.quantity;
      productQty += br.quantity;
    });
    group.colorRows.forEach(c => {
      productTotal += c.price * c.quantity;
      productQty += c.quantity;
    });
    group.variantRows.forEach(v => {
      productTotal += v.price * v.quantity;
      productQty += v.quantity;
    });

    rows.push({
      name: group.productName,
      badge: 'Product',
      indent: 0,
      color: null,
      quantity: productQty,
      unit: group.unit,
      price: productQty > 0 ? productTotal / productQty : 0,
      originalPrice: null,
      hasDiscount: false,
      isHeaderOnly: false,
      showPrice: false,
      showTotal: false,
      rowTotal: productTotal,
      isProductHeader: true,
      image: group.image
    });

    group.baseRows.forEach((br) => {
      rows.push({
        name: group.productName,
        badge: null,
        indent: 1,
        color: null,
        quantity: br.quantity,
        unit: group.unit,
        price: br.price,
        originalPrice: null,
        hasDiscount: false,
        isHeaderOnly: false,
        showPrice: true,
        showTotal: true,
        rowTotal: br.price * br.quantity,
        image: null
      });
    });

    group.colorRows.forEach((c) => {
      rows.push({
        name: group.productName,
        badge: null,
        indent: 1,
        color: c.color,
        quantity: c.quantity,
        unit: group.unit,
        price: c.price,
        originalPrice: null,
        hasDiscount: false,
        isHeaderOnly: false,
        showPrice: true,
        showTotal: true,
        rowTotal: c.price * c.quantity,
        image: null
      });
    });

    const variantGroups = {};
    group.variantRows.forEach(v => {
      const key = v.variantId || 'unknown';
      if (!variantGroups[key]) variantGroups[key] = [];
      variantGroups[key].push(v);
    });

    Object.values(variantGroups).forEach(variants => {
      variants.sort((a, b) => {
        if (!a.isSubVariant && b.isSubVariant) return -1;
        if (a.isSubVariant && !b.isSubVariant) return 1;
        return 0;
      });

      const hasSubVariantInGroup = variants.some(v => v.isSubVariant);

      variants.forEach((v) => {
        const isVariantRow = !v.isSubVariant;
        const isHeaderOnly = isVariantRow
          && hasSubVariantInGroup
          && (v.quantity || 0) === 0;

        rows.push({
          name: isVariantRow ? v.variantName : v.subVariantName,
          badge: null,
          indent: isVariantRow ? 1 : 2,
          color: v.selectedColor,
          quantity: v.quantity,
          unit: v.unit,
          price: v.price,
          originalPrice: v.originalPrice,
          hasDiscount: v.hasDiscount,
          isHeaderOnly,
          showPrice: !isHeaderOnly,
          showTotal: !isHeaderOnly,
          rowTotal: v.price * v.quantity,
          image: null
        });
      });
    });
  } else {
    group.baseRows.forEach((br) => {
      rows.push({
        name: group.productName,
        badge: null,
        indent: 0,
        color: null,
        quantity: br.quantity,
        unit: group.unit,
        price: br.price,
        originalPrice: null,
        hasDiscount: false,
        isHeaderOnly: false,
        showPrice: true,
        showTotal: true,
        rowTotal: br.price * br.quantity,
        image: group.image,
        isFirstOfGroup: rows.length === 0
      });
    });

    group.colorRows.forEach((c) => {
      rows.push({
        name: group.productName,
        badge: null,
        indent: 0,
        color: c.color,
        quantity: c.quantity,
        unit: group.unit,
        price: c.price,
        originalPrice: null,
        hasDiscount: false,
        isHeaderOnly: false,
        showPrice: true,
        showTotal: true,
        rowTotal: c.price * c.quantity,
        image: group.image,
        isFirstOfGroup: rows.length === 0
      });
    });
  }

  return rows;
};

// ============================================================
// MAIN GENERATOR
// ============================================================
const generateInvoicePDF = async (order) => {
  try {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 15;
    const contentWidth = pageWidth - (2 * margin);
    let yPos = margin;

    // ========== LOAD LOGO (footer → local fallback) ==========
    let companyLogoBase64 = null;
    try {
      companyLogoBase64 = await loadLogoBase64();
      if (companyLogoBase64) {
        console.log('✅ Logo loaded successfully');
      } else {
        console.warn('⚠️ No logo found, using initials fallback');
      }
    } catch (error) {
      console.error('Failed to load logo:', error);
    }

    // ========== FETCH CONTACT INFO ==========
    let contactInfo = {
      phone: '01747-708644',
      email: 'support@animekido.com',
      address: 'Rayerbag, Kodomtoli, Jatrabari, Dhaka, Bangladesh'
    };

    try {
      const fetched = await fetchContactInfo();
      if (fetched) {
        contactInfo = fetched;
        console.log('✅ Contact info loaded:', contactInfo);
      }
    } catch (error) {
      console.warn('Failed to load contact info, using defaults:', error);
    }

    // ==================== HEADER ====================
    // Solid teal top section (#2E696E)
    doc.setFillColor(46, 105, 110); // #2E696E
    doc.rect(0, 0, pageWidth, 32, 'F');

    // White card on top of the teal bar
    doc.setFillColor(COLORS.white);
    doc.roundedRect(margin, yPos, contentWidth, 26, 2, 2, 'F');

    const logoBoxSize = 18;          // 18mm × 18mm max box
    const logoX = margin + 5;
    const logoY = yPos + 4;

    // ---- Draw logo preserving aspect ratio (no vertical/horizontal stretch) ----
    const drawLogoPreservingAspect = (base64, boxX, boxY, boxSize) => {
      try {
        // Get natural pixel dimensions from the data URL (works for PNG/JPG)
        const imgProps = doc.getImageProperties(base64);
        const natW = imgProps.width || 1;
        const natH = imgProps.height || 1;
        const ratio = natW / natH;

        let drawW = boxSize;
        let drawH = boxSize;

        if (ratio > 1) {
          // Wider than tall → width is the constraint
          drawW = boxSize;
          drawH = boxSize / ratio;
        } else {
          // Taller than wide → height is the constraint
          drawH = boxSize;
          drawW = boxSize * ratio;
        }

        // Center inside the box
        const offsetX = boxX + (boxSize - drawW) / 2;
        const offsetY = boxY + (boxSize - drawH) / 2;

        // Detect format for addImage (PNG works for most; JPG needs 'JPEG')
        const fmt = base64.startsWith('data:image/jpeg') || base64.startsWith('data:image/jpg')
          ? 'JPEG'
          : 'PNG';

        doc.addImage(base64, fmt, offsetX, offsetY, drawW, drawH);
        return true;
      } catch (err) {
        console.error('Error drawing logo with aspect ratio:', err.message);
        return false;
      }
    };

    const drawInitialsFallback = () => {
      const initials = getCompanyInitials('Anime Kido');
      doc.setFillColor(46, 105, 110); // #2E696E
      doc.roundedRect(logoX, logoY, logoBoxSize, logoBoxSize, 2, 2, 'F');
      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(COLORS.white);
      doc.text(initials, logoX + logoBoxSize / 2, logoY + logoBoxSize / 2 + 1, { align: 'center' });
    };

    if (companyLogoBase64) {
      const ok = drawLogoPreservingAspect(companyLogoBase64, logoX, logoY, logoBoxSize);
      if (!ok) drawInitialsFallback();
    } else {
      drawInitialsFallback();
    }

    const companyX = logoX + logoBoxSize + 8;

    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(31, 41, 55); // #1f2937
    doc.text('Anime', companyX, logoY + 4);

    const brandWidth = doc.getTextWidth('Anime');
    doc.setTextColor(46, 105, 110); // #2E696E teal
    doc.text(' Kido', companyX + brandWidth, logoY + 4);

    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(COLORS.textLight);

    doc.setFont('helvetica', 'bold');
    doc.text('Contact: ', companyX, logoY + 9);
    const contactLabelWidth = doc.getTextWidth('Contact: ');
    doc.setFont('helvetica', 'normal');
    doc.text(contactInfo.phone, companyX + contactLabelWidth, logoY + 9);

    doc.setFontSize(6.5);
    doc.text(contactInfo.email, companyX, logoY + 13);

    doc.setFontSize(6);
    const companyAddressLines = doc.splitTextToSize(contactInfo.address, 70);
    doc.text(companyAddressLines, companyX, logoY + 17);

    const rightAlignX = pageWidth - margin - 5;

    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(COLORS.brand);
    const invoiceNoText = `INVOICE NO: `;
    const orderNumber = order.orderNumber || order._id.slice(-8).toUpperCase();
    doc.text(invoiceNoText, rightAlignX - doc.getTextWidth(invoiceNoText + orderNumber), yPos + 8);
    doc.setTextColor(COLORS.text);
    doc.text(orderNumber, rightAlignX, yPos + 8, { align: 'right' });

    doc.setFontSize(6.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(COLORS.textLight);

    const orderDate = formatDate(order.createdAt);
    const statusLabel = getStatusLabel(order.orderStatus);
    const statusColor = getStatusColor(order.orderStatus);
    const paymentMethod = order.paymentMethod?.toUpperCase() || 'COD';

    doc.text(`Date: ${orderDate}`, rightAlignX, yPos + 11.5, { align: 'right' });

    doc.setTextColor(statusColor);
    doc.text(`Status: ${statusLabel.toUpperCase()}`, rightAlignX, yPos + 15.5, { align: 'right' });
    doc.setTextColor(COLORS.textLight);

    doc.text(`Payment: ${paymentMethod}`, rightAlignX, yPos + 19.5, { align: 'right' });

    // ==================== CUSTOMER & DELIVERY INFO ====================
    yPos += 34;

    const customerColWidth = (contentWidth / 2) - 3;
    const addressColWidth = (contentWidth / 2) - 3;
    const colHeight = 40;

    // Customer info card — sky form surface
    doc.setFillColor(239, 248, 252); // #EFF8FC
    doc.roundedRect(margin, yPos, customerColWidth, colHeight, 2, 2, 'F');

    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(COLORS.brand);
    doc.text('CUSTOMER INFO', margin + 5, yPos + 5);

    let leftY = yPos + 10;
    doc.setFontSize(6.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(COLORS.text);

    doc.setFont('helvetica', 'bold');
    doc.text('Name:', margin + 5, leftY);
    doc.setFont('helvetica', 'normal');
    doc.text(order.customerInfo.fullName || 'N/A', margin + 30, leftY);
    leftY += 4.5;

    if (order.customerInfo.email) {
      doc.setFont('helvetica', 'bold');
      doc.text('Email:', margin + 5, leftY);
      doc.setFont('helvetica', 'normal');
      doc.text(order.customerInfo.email, margin + 30, leftY);
      leftY += 4.5;
    }

    doc.setFont('helvetica', 'bold');
    doc.text('Phone:', margin + 5, leftY);
    doc.setFont('helvetica', 'normal');
    doc.text(order.customerInfo.phone || 'N/A', margin + 30, leftY);
    leftY += 4.5;

    doc.setFont('helvetica', 'bold');
    doc.text('Address:', margin + 5, leftY);
    doc.setFont('helvetica', 'normal');
    const addressLines = doc.splitTextToSize(order.customerInfo.address || 'N/A', customerColWidth - 35);
    for (let i = 0; i < addressLines.length; i++) {
      const xPos = i === 0 ? margin + 30 : margin + 10;
      doc.text(addressLines[i], xPos, leftY + (i * 4));
    }

    const addressColX = margin + customerColWidth + 6;
    // Delivery card — sky form surface
    doc.setFillColor(239, 248, 252); // #EFF8FC
    doc.roundedRect(addressColX, yPos, addressColWidth, colHeight, 2, 2, 'F');

    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(COLORS.brand);
    doc.text('DELIVERY ADDRESS', addressColX + 5, yPos + 5);

    let rightY = yPos + 10;
    doc.setFontSize(6.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(COLORS.text);

    if (order.customerInfo.area) {
      doc.setFont('helvetica', 'bold');
      doc.text('Area/Union:', addressColX + 5, rightY);
      doc.setFont('helvetica', 'normal');
      doc.text(order.customerInfo.area, addressColX + 40, rightY);
      rightY += 4.5;
    }

    if (order.customerInfo.zone) {
      doc.setFont('helvetica', 'bold');
      doc.text('Upazila/Thana:', addressColX + 5, rightY);
      doc.setFont('helvetica', 'normal');
      doc.text(order.customerInfo.zone, addressColX + 40, rightY);
      rightY += 4.5;
    }

    if (order.customerInfo.city) {
      doc.setFont('helvetica', 'bold');
      doc.text('District/City:', addressColX + 5, rightY);
      doc.setFont('helvetica', 'normal');
      doc.text(order.customerInfo.city, addressColX + 40, rightY);
      rightY += 4.5;
    }

    if (order.customerInfo.division) {
      doc.setFont('helvetica', 'bold');
      doc.text('Division:', addressColX + 5, rightY);
      doc.setFont('helvetica', 'normal');
      doc.text(order.customerInfo.division, addressColX + 40, rightY);
      rightY += 4.5;
    }

    yPos += colHeight + 10;

    // ==================== ITEMS TABLE ====================
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(COLORS.text);
    doc.text('ORDER ITEMS', margin, yPos);
    yPos += 5;

    const colPositions = {
      item: margin + 3,
      product: margin + 10,
      unit: margin + contentWidth - 70,
      qty: margin + contentWidth - 55,
      price: margin + contentWidth - 35,
      total: margin + contentWidth - 8
    };

    const drawTableHeader = () => {
      doc.setFillColor(46, 105, 110); // #2E696E teal
      doc.rect(margin, yPos, contentWidth, 7, 'F');

      doc.setFontSize(7);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(COLORS.white);

      doc.text('#', colPositions.item, yPos + 4.5);
      doc.text('Product', colPositions.product, yPos + 4.5);
      doc.text('Unit', colPositions.unit, yPos + 4.5);
      doc.text('Qty', colPositions.qty, yPos + 4.5, { align: 'right' });
      doc.text('Price', colPositions.price, yPos + 4.5, { align: 'right' });
      doc.text('Total', colPositions.total, yPos + 4.5, { align: 'right' });

      yPos += 10;
    };

    drawTableHeader();

    let rowCount = 0;
    let productIndex = 0;

    const groupedItems = groupItemsForPDF(order.items || []);

    groupedItems.forEach((group) => {
      productIndex++;
      const groupRows = buildRowsForGroup(group);
      const rowHeight = 7;

      groupRows.forEach((row) => {
        if (yPos + rowHeight > pageHeight - 55) {
          doc.addPage();
          yPos = margin + 10;
          rowCount = 0;
          drawTableHeader();
        }

        const indent = row.indent || 0;
        const isProductHeader = row.isProductHeader === true;
        const isHeaderOnly = row.isHeaderOnly === true;
        const hidePrice = row.showPrice === false || isHeaderOnly;
        const hideTotal = row.showTotal === false || isHeaderOnly;

        if (rowCount % 2 === 0) {
          doc.setFillColor(248, 251, 251); // #F8FBFB soft
          doc.rect(margin, yPos - 2, contentWidth, rowHeight, 'F');
        }

        if (indent === 2) {
          doc.setFillColor(255, 238, 225); // #FFEEE1 peach
          doc.rect(margin, yPos - 2, contentWidth, rowHeight, 'F');
        } else if (indent === 1) {
          doc.setFillColor(208, 250, 231); // #D0FAE7 mint
          doc.rect(margin, yPos - 2, contentWidth, rowHeight, 'F');
        }

        const textY = yPos + 4;

        doc.setFontSize(6.5);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(COLORS.text);
        if (indent === 0 || isProductHeader) {
          doc.text(productIndex.toString(), colPositions.item, textY);
        }

        let nameX = colPositions.product;
        if (indent === 1) nameX += 4;
        if (indent === 2) nameX += 8;

        if (indent > 0) {
          doc.setTextColor(COLORS.textMuted);
          doc.setFontSize(6);
          doc.text(indent === 2 ? '>>' : '>', nameX - 3, textY);
          doc.setTextColor(COLORS.text);
          doc.setFontSize(6.5);
        }

        const nameFont = isProductHeader ? 'bold' : 'normal';
        doc.setFont('helvetica', nameFont);
        doc.setTextColor(
          isProductHeader ? COLORS.text :
          indent === 1 ? '#2E696E' :
          indent === 2 ? '#6b7280' :
          COLORS.text
        );

        const maxNameWidth = indent === 0 ? 90 : indent === 1 ? 85 : 80;
        let displayName = row.name || '';
        while (doc.getTextWidth(displayName) > maxNameWidth && displayName.length > 3) {
          displayName = displayName.substring(0, displayName.length - 1);
        }
        if (displayName !== (row.name || '')) {
          displayName = displayName.substring(0, displayName.length - 3) + '...';
        }
        doc.text(displayName, nameX, textY);

        if (!isHeaderOnly) {
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(COLORS.textLight);
          doc.text(row.unit || 'pcs', colPositions.unit, textY);
          doc.setTextColor(COLORS.text);
        }

        if (isHeaderOnly) {
          doc.setTextColor(COLORS.textMuted);
          doc.text('-', colPositions.qty, textY, { align: 'right' });
          doc.setTextColor(COLORS.text);
        } else {
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(COLORS.text);
          doc.text((row.quantity || 0).toString(), colPositions.qty, textY, { align: 'right' });
        }

        if (hidePrice) {
          doc.setTextColor(COLORS.textMuted);
          doc.text('-', colPositions.price, textY, { align: 'right' });
          doc.setTextColor(COLORS.text);
        } else {
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(COLORS.text);
          doc.text(formatPrice(row.price), colPositions.price, textY, { align: 'right' });
        }

        if (hideTotal) {
          doc.setTextColor(COLORS.textMuted);
          doc.text('-', colPositions.total, textY, { align: 'right' });
          doc.setTextColor(COLORS.text);
        } else {
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(COLORS.brand);
          doc.text(formatPrice(row.rowTotal), colPositions.total, textY, { align: 'right' });
          doc.setTextColor(COLORS.text);
        }

        yPos += rowHeight;
        rowCount++;
      });
    });

    yPos += 5;

    // ==================== SUMMARY SECTION ====================
    const summaryWidth = 85;
    const summaryX = pageWidth - margin - summaryWidth;

    if (yPos + 55 > pageHeight - 20) {
      doc.addPage();
      yPos = margin + 10;
    }

    doc.setFillColor(239, 248, 252); // #EFF8FC
    doc.setDrawColor(46, 105, 110);  // #2E696E
    doc.setLineWidth(0.3);
    doc.roundedRect(summaryX, yPos, summaryWidth, 50, 2, 2, 'FD');

    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(COLORS.brand);
    doc.text('SUMMARY', summaryX + 3, yPos + 5);

    let summaryY = yPos + 9;
    doc.setFontSize(6.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(COLORS.text);

    const subtotal = order.subtotal || 0;
    const shippingCost = order.shippingCost || 0;
    const discount = order.discount || 0;
    const total = order.total || 0;

    doc.text('Subtotal:', summaryX + 3, summaryY);
    doc.text(formatPrice(subtotal), summaryX + summaryWidth - 3, summaryY, { align: 'right' });
    summaryY += 4.5;

    doc.text('Shipping:', summaryX + 3, summaryY);
    doc.text(formatPrice(shippingCost), summaryX + summaryWidth - 3, summaryY, { align: 'right' });
    summaryY += 4.5;

    if (discount > 0) {
      doc.setTextColor(COLORS.paid);
      doc.text('Discount:', summaryX + 3, summaryY);
      doc.text(`-${formatPrice(discount)}`, summaryX + summaryWidth - 3, summaryY, { align: 'right' });
      doc.setTextColor(COLORS.text);
      summaryY += 4.5;
    }

    doc.setDrawColor(COLORS.brand);
    doc.setLineWidth(0.3);
    doc.line(summaryX + 3, summaryY - 1, summaryX + summaryWidth - 3, summaryY - 1);

    summaryY += 2;

    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(COLORS.brand);
    doc.text('TOTAL:', summaryX + 3, summaryY);
    doc.text(formatPrice(total), summaryX + summaryWidth - 3, summaryY, { align: 'right' });

    summaryY += 5;
    doc.setFontSize(5.5);
    doc.setFont('helvetica', 'normal');

    const paymentStatus = order.paymentStatus?.toUpperCase() || 'PENDING';
    const paymentStatusColor = paymentStatus === 'PAID' ? COLORS.paid :
                              paymentStatus === 'PENDING' ? COLORS.unpaid :
                              COLORS.textLight;
    doc.setTextColor(paymentStatusColor);
    doc.text(`Payment Status: ${paymentStatus}`, summaryX + 3, summaryY);

    yPos += 55;

    // ==================== ORDER NOTES ====================
    if (order.customerInfo?.note) {
      if (yPos > pageHeight - 35) {
        doc.addPage();
        yPos = margin + 10;
      }

      doc.setDrawColor(COLORS.brand);
      doc.setLineWidth(0.3);
      doc.line(margin, yPos, pageWidth - margin, yPos);
      yPos += 5;

      doc.setFontSize(7);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(COLORS.brand);
      doc.text('ORDER NOTES:', margin, yPos);

      doc.setFontSize(6);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(COLORS.textLight);

      const noteLines = doc.splitTextToSize(order.customerInfo.note, contentWidth);
      doc.text(noteLines, margin, yPos + 4);
      yPos += (noteLines.length * 4) + 10;
    }

    // ==================== FOOTER ====================
    const footerY = pageHeight - 8;

    doc.setDrawColor(COLORS.brand);
    doc.setLineWidth(0.3);
    doc.line(margin, footerY - 4, pageWidth - margin, footerY - 4);

    doc.setFontSize(5.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(COLORS.textMuted);

    doc.text('Thank you for shopping with Anime Kido!', pageWidth / 2, footerY, { align: 'center' });
    doc.text(`For any queries, contact us at ${contactInfo.email}`, pageWidth / 2, footerY + 4, { align: 'center' });

    // ==================== RETURN BUFFER ====================
    const pdfBuffer = doc.output('arraybuffer');

    return {
      success: true,
      fileName: `Invoice_${orderNumber}.pdf`,
      buffer: Buffer.from(pdfBuffer)
    };

  } catch (error) {
    console.error('PDF Generation Error:', error);
    throw error;
  }
};

module.exports = { generateInvoicePDF };