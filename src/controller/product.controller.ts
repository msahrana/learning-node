import type { IncomingMessage, ServerResponse } from 'http';
import { insertProduct, readProduct } from '../service/product.service';
import type { IProduct } from '../types/product.type';
import { parseBody } from '../utility/parseBody';
import { sendResponse } from '../utility/sendResponse';

export const productController = async (
    req: IncomingMessage,
    res: ServerResponse,
) => {
    const url = req.url;
    const method = req.method;
    const urlParts = url?.split('/');
    const id =
        urlParts && urlParts[1] === 'products' ? Number(urlParts[2]) : null;
    // GET Method : (Get all products)
    if (url === '/products' && method === 'GET') {
        try {
            const products = readProduct();
            return sendResponse(
                res,
                200,
                true,
                'Products received successfully',
                products,
            );
        } catch (error) {
            return sendResponse(res, 500, true, 'Something went wrong!', error);
        }
    } else if (method === 'GET' && id !== null) {
        // GET Method : (Get single products)
        try {
            const products = readProduct();
            const product = products.find((p: IProduct) => p.id === id); // id searching
            if (!product) {
                return sendResponse(res, 500, true, 'Product not found!');
            }
            return sendResponse(
                res,
                200,
                true,
                'Single Product received successfully',
                product,
            );
        } catch (error) {
            return sendResponse(res, 500, true, 'Something went wrong!', error);
        }
    } else if (method === 'POST' && url === '/products') {
        // POST Method : (data create)
        try {
            const body = await parseBody(req);
            const products = readProduct();
            const newProduct = {
                id: Date.now(),
                ...body,
            };
            products.push(newProduct);
            insertProduct(products);
            return sendResponse(
                res,
                200,
                true,
                'Product create successfully',
                newProduct,
            );
        } catch (error) {
            return sendResponse(res, 500, true, 'Something went wrong!', error);
        }
    } else if (method === 'PUT' && id !== null) {
        // PUT Method : (single data update)
        try {
            const body = await parseBody(req);
            const products = readProduct();
            const index = products.findIndex((p: IProduct) => p.id === id); // id searching
            // Error handling
            if (index < 0) {
                return sendResponse(res, 500, true, 'Product not found!', null);
            }
            products[index] = { id: products[index].id, ...body };
            insertProduct(products);
            return sendResponse(
                res,
                200,
                true,
                'Product create successfully',
                products[index],
            );
        } catch (error) {
            return sendResponse(res, 500, true, 'Something went wrong!', error);
        }
    } else if (method === 'DELETE' && id !== null) {
        // DELETE Method : (single data delete)
        try {
            const products = readProduct();
            const index = products.findIndex((p: IProduct) => p.id === id); // id searching
            // Error handling
            if (index < 0) {
                return sendResponse(
                    res,
                    500,
                    true,
                    'Product not found yet!',
                    null,
                );
            }
            products.splice(index, 1);
            insertProduct(products);
            return sendResponse(
                res,
                200,
                true,
                'Product delete successfully!',
                products[index],
            );
        } catch (error) {
            return sendResponse(res, 500, true, 'Something went wrong!', error);
        }
    }
};
