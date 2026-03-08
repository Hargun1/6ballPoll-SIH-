# 🖼️ Image Guide - How to Add Your Own Images

## 📁 **Image Files You Need to Add**

### **Main Destination Images** (for the homepage cards)
Place these in the root folder of your project:

1. **`temple.jpg`** - Baidyanath Temple main image
2. **`hundru-falls.jpg`** - Hundru Falls main image  
3. **`betla-national-park.jpg`** - Betla National Park main image
4. **`rajrappa-temple.jpg`** - Rajrappa Temple main image
5. **`netarhat-hill-station.jpg`** - Netarhat Hill Station main image
6. **`patratu-valley.jpg`** - Patratu Valley main image

### **VR Images** (for 360° virtual tours)
Each destination needs 3 VR images (2:1 aspect ratio recommended):

#### **Baidyanath Temple VR Images:**
- **`temple-entrance.jpg`** - Temple entrance view
- **`temple-mainhall.jpg`** - Main hall interior
- **`temple-courtyard.jpg`** - Courtyard area

#### **Hundru Falls VR Images:**
- **`hundru-waterfall-view.jpg`** - Main waterfall view
- **`hundru-pool-area.jpg`** - Pool area at base
- **`hundru-viewpoint.jpg`** - Elevated viewpoint

#### **Betla National Park VR Images:**
- **`betla-forest-trail.jpg`** - Forest walking trail
- **`betla-watering-hole.jpg`** - Wildlife watering hole
- **`betla-wildlife-viewing.jpg`** - Wildlife viewing point

#### **Rajrappa Temple VR Images:**
- **`rajrappa-temple-complex.jpg`** - Temple complex view
- **`rajrappa-sacred-river.jpg`** - Sacred river area
- **`rajrappa-prayer-hall.jpg`** - Prayer hall interior

#### **Netarhat Hill Station VR Images:**
- **`netarhat-sunrise-point.jpg`** - Sunrise point view
- **`netarhat-forest-walk.jpg`** - Forest walking path
- **`netarhat-valley-view.jpg`** - Valley viewpoint

#### **Patratu Valley VR Images:**
- **`patratu-valley-overview.jpg`** - Valley overview
- **`patratu-lake-view.jpg`** - Lake view
- **`patratu-hillside.jpg`** - Hillside view

## 📐 **Image Specifications**

### **Main Destination Images:**
- **Aspect Ratio:** 16:9 or 4:3 (landscape)
- **Recommended Size:** 800x450px or 1200x675px
- **Format:** JPG or PNG
- **Quality:** High resolution for web display

### **VR Images (360° Panoramic):**
- **Aspect Ratio:** 2:1 (panoramic)
- **Recommended Size:** 800x400px or 1200x600px
- **Format:** JPG (preferred for VR)
- **Quality:** High resolution for VR viewing

## 🔧 **How to Update Images**

### **Method 1: Replace Existing Images**
1. Find the image file name in the list above
2. Replace the existing file with your new image
3. Keep the same filename
4. Refresh your browser

### **Method 2: Update File Names**
1. Open `destinations-hardcoded.js`
2. Find the image file name you want to change
3. Update the filename in the code
4. Save the file
5. Add your new image with the updated name

### **Example:**
```javascript
// In destinations-hardcoded.js
{
  name: 'Baidyanath Temple',
  image: 'my-temple-photo.jpg', // Change this
  vrLocations: [
    {
      name: 'Temple Entrance',
      image: 'my-temple-entrance.jpg', // Change this
      description: '...'
    }
  ]
}
```

## 🎯 **Image Sources**

### **Where to Find Images:**
1. **Your own photos** - Best option for authenticity
2. **Stock photo websites** - Unsplash, Pexels, Pixabay
3. **Tourism websites** - Official Jharkhand tourism sites
4. **Travel blogs** - High-quality travel photography

### **Image Requirements:**
- ✅ **High quality** and clear
- ✅ **Appropriate lighting** for the scene
- ✅ **Good composition** and framing
- ✅ **Relevant to the location** described
- ✅ **Web-optimized** file size (under 2MB each)

## 🚀 **Quick Start**

1. **Download or take photos** of the destinations
2. **Resize them** to the recommended dimensions
3. **Rename them** to match the file names above
4. **Place them** in your project folder
5. **Open `index.html`** in your browser to see the results!

## 📱 **Testing Your Images**

1. Open `index.html` in your browser
2. Check that all destination cards show your images
3. Click on any destination to enter VR mode
4. Test all 3 VR locations for each destination
5. Make sure images load properly and look good

## 🎨 **Tips for Great Images**

### **Main Destination Images:**
- Show the **full destination** or most iconic view
- Use **good lighting** (golden hour is best)
- Include **people or scale** to show size
- Avoid **cluttered backgrounds**

### **VR Images:**
- Take **panoramic shots** (360° if possible)
- Ensure **seamless edges** for VR viewing
- Use **consistent lighting** across all 3 views
- Include **interesting details** in each view

**That's it! Your Jharkhand Tourism website is ready with your own images!** 🎉
