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

void	*btree_search_item(t_btree *root, void *data_ref, int (*cmpf)(void *, void *));

/* the first input is searched for in a tree of the rest */
int	main(int argc, char **argv)
{
	INPUTS("h", "m", "f", "t", "b", "h", "p", "x");
	t_btree	*r = tree(n_in - 1, in + 1);
	char	*found = btree_search_item(r, in[0], (int (*)(void *, void *))strcmp);

	printf("search %s -> %s\n", in[0], found ? found : "NULL");
	printf("search zz -> %s\n", btree_search_item(r, "zz", (int (*)(void *, void *))strcmp) ? "found" : "NULL");
	printf("empty tree -> %s\n", btree_search_item(NULL, "a", (int (*)(void *, void *))strcmp) ? "found" : "NULL");
	release(r);
	return (0);
}
