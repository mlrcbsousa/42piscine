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

int	btree_level_count(t_btree *root);

int	main(int argc, char **argv)
{
	INPUTS("m", "f", "t", "b", "h", "p", "x", "a");
	for (int n = 0; n <= n_in; n++)
	{
		t_btree	*r = tree(n, in);

		printf("%d items -> %d levels\n", n, btree_level_count(r));
		release(r);
	}
	return (0);
}
