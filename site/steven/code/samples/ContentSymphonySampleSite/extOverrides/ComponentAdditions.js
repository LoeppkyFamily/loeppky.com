/**
 * @author loeppky
 */
Ext.Component.prototype.onRender = Ext.Component.prototype.onRender.createSequence(function(ct, position) {
	if (this.idCls) {
		this.addClass(this.idCls);
	}
});
