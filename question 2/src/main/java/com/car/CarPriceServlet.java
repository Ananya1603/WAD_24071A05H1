package com.car;

import java.io.IOException;
import java.io.PrintWriter;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/CarPriceServlet")
public class CarPriceServlet extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        String carName = request.getParameter("carName");
        double basePrice = Double.parseDouble(request.getParameter("basePrice"));
        double taxRate = Double.parseDouble(request.getParameter("taxRate"));

        double taxAmount = basePrice * (taxRate / 100);
        double totalPrice = basePrice + taxAmount;

        response.setContentType("text/html");
        PrintWriter out = response.getWriter();

        out.println("<!DOCTYPE html><html><head><title>Car Price Result</title>");
        out.println("<style>body{margin-bottom:40px;} footer{position:fixed;bottom:0;left:0;width:100%;text-align:center;font-size:13px;color:black;background:#f9f9f9;padding:8px 0;border-top:1px solid #ddd;}</style>");
        out.println("</head><body>");
        out.println("<h2>Car Price After Tax</h2>");
        out.println("<table border='1' cellpadding='8'>");
        out.println("<tr><th>Detail</th><th>Amount ($)</th></tr>");
        out.println("<tr><td>Car Name</td><td>" + carName + "</td></tr>");
        out.printf("<tr><td>Base Price</td><td>%.2f</td></tr>", basePrice);
        out.printf("<tr><td>Tax Rate</td><td>%.2f%%</td></tr>", taxRate);
        out.printf("<tr><td>Tax Amount</td><td>%.2f</td></tr>", taxAmount);
        out.printf("<tr><td><b>Total Price</b></td><td><b>%.2f</b></td></tr>", totalPrice);
        out.println("</table>");
        out.println("<br><a href='index.html'>Go Back</a>");
        out.println("<footer>&copy; 24071A05H1 All Rights Reserved</footer>");
        out.println("</body></html>");
    }
}
