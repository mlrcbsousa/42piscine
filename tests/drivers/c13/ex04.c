#include "../driver.h"

#include "ft_btree.h"

__attribute__((weak)) t_btree	*btree_create_node(void *item)
{
	t_btree	*n = calloc(1, sizeof(t_btree));

	n->item = item;
	return (n);
}

/* a search tree of the inputs, by strcmp, equal items to the right */
__attribute__((unused)) static void	insert(t_btree **r, char *s)
{
	while (*r)
		r = strcmp(s, (*r)->item) < 0 ? &(*r)->left : &(*r)->right;
	*r = btree_create_node(s);
}

__attribute__((unused)) static t_btree	*tree(int n, char **s)
{
	t_btree	*r = NULL;

	for (int i = 0; i < n; i++)
		insert(&r, s[i]);
	return (r);
}

__attribute__((unused)) static void	release(t_btree *r)
{
	if (!r)
		return ;
	release(r->left);
	release(r->right);
	free(r);
}

__attribute__((unused)) static void	put(void *item)
{
	printf(" %s", (char *)item);
}

void	btree_insert_data(t_btree **root, void *item, int (*cmpf)(void *, void *));

static void	print(t_btree *r, int depth)
{
	if (!r)
		return ;
	print(r->right, depth + 1);
	printf("%*s%s\n", depth * 4, "", (char *)r->item);
	print(r->left, depth + 1);
}

/* the tree, turned 90 degrees: the root on the left, right subtrees above */
int	main(int argc, char **argv)
{
	INPUTS("m", "f", "t", "b", "h", "p", "x", "m");
	t_btree	*r = NULL;

	for (int i = 0; i < n_in; i++)
		btree_insert_data(&r, in[i], (int (*)(void *, void *))strcmp);
	print(r, 0);
	release(r);
	return (0);
}
