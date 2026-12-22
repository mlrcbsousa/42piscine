#include "ft_btree.h"

t_btree	*btree_create_node(void *item)
{
	t_btree *elem;

	elem = (t_btree *)malloc(sizeof(t_btree));
	elem->right = 0;
	elem->left = 0;
	elem->item = item;
	return (elem);
}
