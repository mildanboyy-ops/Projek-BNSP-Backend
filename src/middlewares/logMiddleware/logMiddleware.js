const { SystemLog } = require('../../db/models');

const logMiddleware = async (req, res, next) => {
    // Only log data-changing operations
    const sensitiveMethods = ['POST', 'PUT', 'DELETE', 'PATCH'];
    
    if (sensitiveMethods.includes(req.method)) {
        // We use res.on('finish') to log after the request is processed
        res.on('finish', async () => {
            if (res.statusCode >= 200 && res.statusCode < 300) {
                try {
                    const user = req.user || {};
                    const userId = user.id || null;
                    const role = user.role || 'guest';
                    const ipAddress = req.ip || req.connection.remoteAddress;
                    const userAgent = req.get('User-Agent');
                    
                    let action = `${req.method} ${req.originalUrl}`;
                    let moduleName = req.originalUrl.split('/')[2] || 'unknown';
                    
                    // Cleanup module name (e.g. from /api/siswa/1 to siswa)
                    moduleName = moduleName.split('?')[0];

                    await SystemLog.create({
                        userId,
                        role,
                        action,
                        module: moduleName,
                        description: `User ${role} performed ${req.method} on ${moduleName}. Body: ${JSON.stringify(req.body)}`,
                        ipAddress,
                        userAgent
                    });
                } catch (error) {
                    console.error('Error recording SystemLog:', error);
                }
            }
        });
    }
    
    next();
};

module.exports = logMiddleware;
