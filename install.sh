#!/bin/bash

echo "========================================"
echo "Internship Certificate System Installer"
echo "========================================"
echo ""

echo "[1/4] Installing Backend Dependencies..."
cd server
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Backend installation failed!"
    exit 1
fi
echo "Backend dependencies installed successfully!"
echo ""

echo "[2/4] Creating Upload Directories..."
mkdir -p uploads/templates
mkdir -p uploads/certificates
echo "Upload directories created!"
echo ""

echo "[3/4] Installing Frontend Dependencies..."
cd ../client
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Frontend installation failed!"
    exit 1
fi
echo "Frontend dependencies installed successfully!"
echo ""

echo "[4/4] Setup Complete!"
echo ""
echo "========================================"
echo "Next Steps:"
echo "========================================"
echo "1. Setup MySQL database:"
echo "   mysql -u root -p < database/schema.sql"
echo ""
echo "2. Configure server/.env with your MySQL credentials"
echo ""
echo "3. Start backend: cd server && npm run dev"
echo ""
echo "4. Start frontend: cd client && npm run dev"
echo ""
echo "5. Access at http://localhost:3000"
echo "========================================"
