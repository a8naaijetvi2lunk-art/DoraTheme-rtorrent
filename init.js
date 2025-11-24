/*
 * ruTorrent Modern Theme 2025
 * Initialization Script
 * Changes progress bar colors
 */

plugin.modern2025AllDone = plugin.allDone;
plugin.allDone = function()
{
    plugin.modern2025AllDone.call(this);
    
    // Configure plugin meters (diskspace, quotaspace, cpuload)
    $.each(["diskspace", "quotaspace", "cpuload"], function(ndx, name)
    {
        var plg = thePlugins.get(name);
        if(plg && plg.enabled)
        {
            // Violet to Green gradient
            plg.prgStartColor = new RGBackground("#6366f1");  // Indigo
            plg.prgEndColor = new RGBackground("#22c55e");    // Green
        }
    });
}

// Override table creation to set progress bar colors
plugin.oldTableCreate = dxSTable.prototype.create;
dxSTable.prototype.create = function(ele, styles, aName)
{
    plugin.oldTableCreate.call(this, ele, styles, aName);
    
    // Progress bar gradient: Indigo to Light Indigo
    this.prgStartColor = new RGBackground("#6366f1");  // Indigo
    this.prgEndColor = new RGBackground("#818cf8");    // Light Indigo
}
