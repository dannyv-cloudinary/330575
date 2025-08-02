import { v2 as cloudinary } from "cloudinary";

cloudinary.config({ 
	cloud_name: '', 
	api_key: '', 
	api_secret: ''
});

const item = {item_id: "1234567890"};
const imageFileName = "cat.jpg";
const imagePath = `./assets/${imageFileName}`;

const uploadOptions = {
	asset_folder: `01/images/${item.item_id}`, // This creates the folder structure
	public_id: imageFileName.split('.')[0] + "3", // Use filename without extension as public_id
	resource_type: 'image', // Specify resource type
	overwrite: true, // Overwrite if an asset with the same public_id exists
};

console.log('Uploading to Cloudinary:', {
	imagePath,
	...uploadOptions
});

// Upload image
const uploadResult = await cloudinary.uploader.upload(imagePath, uploadOptions);

// Log response
console.log('Cloudinary upload response:', uploadResult);